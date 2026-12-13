# Respaldo diario de Profe Apps: base de datos + archivos + carpetas locales (deuda NP).
#   -Modo Copiar    hace la copia de hoy (si ya esta, no hace nada; -Forzar la repite)
#   -Modo Revisar   solo avisa si hace dias que no hay copia
param([ValidateSet('Copiar', 'Revisar')][string]$Modo = 'Copiar', [switch]$Forzar)
. (Join-Path $PSScriptRoot 'comun.ps1')

$hoy = Get-Date -Format 'yyyy-MM-dd'
$est = @{ ultima = $null; aviso = $null; instalado = $hoy }
$prev = Leer-Json $ArchEstado
if ($prev) { foreach ($p in $prev.PSObject.Properties) { $est[$p.Name] = $p.Value } }

function Avisar-Hoy([string]$t) {      # un aviso al dia como maximo
    if ($est.aviso -eq $hoy) { Anotar $t; return }
    $est.aviso = $hoy; Escribir-Json $ArchEstado $est; Avisar $t
}
function Revisar-Atraso {
    $desde = if ($est.ultima) { $est.ultima } else { $est.instalado }
    $dias = ((Get-Date).Date - [datetime]::ParseExact($desde, 'yyyy-MM-dd', $null)).Days
    if ($dias -ge $C.DiasAviso) { Avisar-Hoy "Hace $dias días que no se respalda Profe Apps.`n`nCuéntaselo a Claude en una sesión de Profe Apps." }
}
if ($Modo -eq 'Revisar') { Revisar-Atraso; exit 0 }

$candado = New-Object Threading.Mutex($false, 'Local\ProfeAppsRespaldo')
$mio = $false
try { $mio = $candado.WaitOne(0) } catch [Threading.AbandonedMutexException] { $mio = $true }
if (-not $mio) { exit 0 }

# ---------- base de datos ----------
$dirDia = Join-Path $C.Destino 'base\diarias'; $dirMes = Join-Path $C.Destino 'base\mensuales'
$dirArch = Join-Path $C.Destino 'archivos'; $dirAnt = Join-Path $C.Destino 'archivos-anteriores'
foreach ($d in $dirDia, $dirMes, $dirArch) { [void][IO.Directory]::CreateDirectory($d) }

function Copiar-Base($clave) {
    $antes = Huellas $clave
    $tmp = Join-Path $C.Privado 'base.tmp'
    if (Test-Path $tmp) { Remove-Item -LiteralPath $tmp }
    $r = Correr 'pg_dump.exe' @('-d', (Conexion), '-Fc', '-f', $tmp) $clave
    if ($r.Codigo -ne 0) { Fallo 'Copia de la base' $r }
    $despues = Huellas $clave
    $roles = (Consultar "select coalesce(json_agg(rolname), '[]') from pg_roles where rolname !~ '^pg_';" $clave) | ConvertFrom-Json

    # La copia se lee entera y debe traer los datos de todas las tablas de la app.
    $r = Correr 'pg_restore.exe' @('-f', 'NUL', $tmp) ''
    if ($r.Codigo -ne 0) { throw "La copia de la base salio danada: $($r.Error)" }
    $lista = (Correr 'pg_restore.exe' @('--list', $tmp) '').Salida
    $faltan = @($despues.Keys | Where-Object { $_ -like 'public.*' -and $lista -notmatch ('TABLE DATA public ' + [regex]::Escape($_.Substring(7)) + ' ') })
    if (-not @($despues.Keys -like 'public.*').Count) { throw 'La base no mostro ninguna tabla' }
    if ($faltan.Count) { throw "A la copia le faltan tablas: $($faltan -join ', ')" }

    $tablas = [ordered]@{}
    foreach ($t in ($despues.Keys | Sort-Object)) {
        $quieta = $antes[$t] -and $antes[$t].huella -eq $despues[$t].huella
        $tablas[$t] = @{ filas = $despues[$t].filas; huella = $despues[$t].huella; quieta = [bool]$quieta }
    }
    $total = ($tablas.Keys | Where-Object { $_ -like 'public.*' } | ForEach-Object { $tablas[$_].filas } | Measure-Object -Sum).Sum
    $ult = Get-ChildItem $dirDia -Filter '*.json' | Where-Object { $_.Name -ne "profe-apps-$hoy.json" } | Sort-Object Name | Select-Object -Last 1
    $script:bajon = $null
    if ($ult) { $a = (Leer-Json $ult.FullName).total; if ($a -gt 0 -and $total -lt $a * 0.8) { $script:bajon = "La base tenía $a registros en la copia anterior y ahora tiene $total." } }

    $fin = Join-Path $dirDia "profe-apps-$hoy.dump"
    Move-Item -LiteralPath $tmp -Destination $fin -Force
    Escribir-Json ($fin -replace '\.dump$', '.json') @{ fecha = $hoy; total = $total; roles = @($roles); tablas = $tablas; md5 = (Md5 $fin) }
    $mes = $hoy.Substring(0, 7)
    if (-not (Get-ChildItem $dirMes -Filter "profe-apps-$mes-*.dump")) { Copy-Item ($fin -replace '\.dump$', '.*') $dirMes }
    Anotar ('Base copiada: {0} tablas, {1} registros, {2:N1} MB' -f @($tablas.Keys -like 'public.*').Count, $total, ((Get-Item $fin).Length / 1MB))
}

# ---------- archivos ----------
function Nombre-Local([string]$clave) {
    ($clave.Split('/') | ForEach-Object {
        $x = [regex]::Replace($_, '[<>:"|?*%\\\x00-\x1f]|[. ]$', { param($m) '%{0:X2}' -f [int][char]$m.Value })
        if ($x -match '^(con|prn|aux|nul|com\d|lpt\d)(\.|$)') { "%_$x" } else { $x }
    }) -join '\'
}
function Copiar-Archivos($clave) {
    $json = Consultar "select coalesce(json_agg(json_build_object('b', bucket_id, 'n', name, 'e', trim(both '""' from metadata->>'eTag'), 's', (metadata->>'size')::bigint) order by bucket_id, name), '[]') from storage.objects where metadata is not null;" $clave
    $objs = @($json | ConvertFrom-Json | ForEach-Object { $_ })
    $cerrados = @((Consultar "select coalesce(json_agg(id), '[]') from storage.buckets where not public;" $clave) | ConvertFrom-Json | ForEach-Object { $_ })
    $arcIdx = Join-Path $dirArch '_indice.json'
    $idx = Leer-Indice $arcIdx; $usados = @{}
    foreach ($k in $idx.Keys) { $usados[$idx[$k].local.ToLower()] = $k }
    if ($C.ProbarCerrados) { $cerrados = @($C.ProbarCerrados) }      # solo para pruebas (PROFE_RESPALDO_CONFIG)
    $web = New-Object Net.WebClient; $webCerrada = $null
    $vistos = Tabla-Exacta; $malos = @(); $nuevos = 0; $bytes = 0; $i = 0
    foreach ($o in $objs) {
        $k = "$($o.b)/$($o.n)"; $vistos[$k] = 1
        $e = $idx[$k]
        if ($e) { $rel = $e.local } else {
            $rel = Nombre-Local $k
            if ($usados[$rel.ToLower()]) { $rel = [IO.Path]::Combine([IO.Path]::GetDirectoryName($rel), [IO.Path]::GetFileNameWithoutExtension($rel) + '~' + [guid]::NewGuid().ToString('N').Substring(0, 6) + [IO.Path]::GetExtension($rel)) }
        }
        $ruta = Join-Path $dirArch $rel
        if ($e -and $e.etag -eq $o.e -and (Test-Path -LiteralPath $ruta) -and (Get-Item -LiteralPath $ruta).Length -eq $o.s) { $e.borrado = $null; continue }
        $cerrado = $cerrados -contains $o.b
        if ($cerrado -and -not $webCerrada) { $webCerrada = Web-Cerrada (Leer-Clave $ArchClaveArch) }
        $url = if ($cerrado) { Url-Cerrada $k } else { "$($C.Url)/storage/v1/object/public/" + (($k.Split('/') | ForEach-Object { [Uri]::EscapeDataString($_) }) -join '/') + "?respaldo=$($o.e)" }
        $tmp = Join-Path $C.Privado 'archivo.tmp'; $bien = $false; $motivo = ''
        foreach ($vez in 1..3) {
            try {
                if ($cerrado) { $webCerrada.DownloadFile($url, $tmp) } else { $web.DownloadFile($url, $tmp) }
                $largo = (Get-Item -LiteralPath $tmp).Length
                if ($largo -ne $o.s) { $motivo = "pesa $largo y debia pesar $($o.s)" }
                elseif ($o.e -match '^[0-9a-f]{32}$' -and (Md5 $tmp) -ne $o.e) { $motivo = 'el contenido no coincide' }
                else { $bien = $true; break }
            } catch { $motivo = $_.Exception.GetBaseException().Message }
            Start-Sleep -Seconds (2 * $vez)
        }
        if (-not $bien) { $malos += "$k ($motivo)"; continue }
        [void][IO.Directory]::CreateDirectory((Split-Path -Parent $ruta))
        if (Test-Path -LiteralPath $ruta) {            # cambio en la app: la version anterior se conserva
            $ant = Join-Path $dirAnt "$hoy\$rel"
            [void][IO.Directory]::CreateDirectory((Split-Path -Parent $ant))
            Move-Item -LiteralPath $ruta -Destination $ant -Force
        }
        Move-Item -LiteralPath $tmp -Destination $ruta
        $idx[$k] = @{ local = $rel; etag = $o.e; peso = $o.s; borrado = $null }; $usados[$rel.ToLower()] = $k
        $nuevos++; $bytes += $o.s; $i++
        if ($i % 50 -eq 0) { Escribir-Indice $arcIdx $idx }
    }
    foreach ($k in @($idx.Keys)) { if (-not $vistos[$k] -and -not $idx[$k].borrado) { $idx[$k].borrado = $hoy } }
    Escribir-Indice $arcIdx $idx
    Anotar ('Archivos: {0} en la app, {1} copiados ahora ({2:N1} MB)' -f $objs.Count, $nuevos, ($bytes / 1MB))
    if ($malos.Count) { throw "No se pudieron copiar $($malos.Count) archivos: $(($malos | Select-Object -First 5) -join '; ')" }
}

function Copiar-Locales {
    foreach ($l in $C.Locales) {
        if (-not (Test-Path -LiteralPath $l)) { throw "No se encuentra la carpeta $l" }
        $a = Join-Path $C.Destino ('computador\' + (Split-Path -Leaf $l))
        & robocopy.exe $l $a /E /R:1 /W:1 /NFL /NDL /NJH /NJS /NP | Out-Null
        if ($LASTEXITCODE -ge 8) { throw "No se pudo copiar $l" }
    }
}

function Avisar-Bajon {
    if ($script:bajon) { Avisar-Hoy "$($script:bajon)`n`nSi no borraste nada, cuéntaselo a Claude. Las copias anteriores siguen guardadas." }
}

# Cada 3 meses se prueba sola la recuperacion, en este computador y sin tocar la base real.
function Probar-Trimestral {
    $p = Leer-Json (Join-Path $C.Privado 'prueba.json')
    if ($p -and ((Get-Date) - [datetime]::ParseExact($p.fecha, 'yyyy-MM-dd', $null)).Days -lt 90) { return }
    & powershell.exe -NoProfile -ExecutionPolicy Bypass -File (Join-Path $PSScriptRoot 'probar.ps1') | Out-Null
    if ($LASTEXITCODE -ne 0) { Avisar-Hoy "La prueba de recuperar el respaldo de Profe Apps no salió bien.`n`nCuéntaselo a Claude en una sesión de Profe Apps." }
}

# Se conservan las ultimas diarias; las mensuales no se borran nunca. Solo toca archivos con el nombre exacto.
function Rotar {
    Get-ChildItem $dirDia -File | Where-Object { $_.Name -match '^profe-apps-\d{4}-\d\d-\d\d\.dump$' } | Sort-Object Name -Descending | Select-Object -Skip $C.Diarias |
        ForEach-Object { Remove-Item -LiteralPath $_.FullName; $j = $_.FullName -replace '\.dump$', '.json'; if (Test-Path $j) { Remove-Item -LiteralPath $j } }
}

try {
    if ($est.ultima -eq $hoy -and -not $Forzar) { exit 0 }
    Anotar 'Empieza la copia'
    $clave = Leer-Clave
    Copiar-Base $clave
    Copiar-Archivos $clave
    Copiar-Locales
    if (-not $bajon) { Rotar }
    $est.ultima = $hoy; Escribir-Json $ArchEstado $est
    $gb = (Get-ChildItem -LiteralPath $C.Destino -Recurse -File | Measure-Object Length -Sum).Sum / 1GB
    Anotar ('Copia completa. Ocupa {0:N2} GB' -f $gb)
    Avisar-Bajon
    Probar-Trimestral
    if ($gb -gt $C.TopeGB * 0.8) { Avisar-Hoy ('El respaldo de Profe Apps ya ocupa {0:N1} GB de los {1} GB acordados.' -f $gb, $C.TopeGB) }
} catch {
    $m = $_.Exception.Message
    Anotar "ERROR: $m"
    Avisar-Bajon
    if ($m -like 'RED:*') { Revisar-Atraso }       # sin internet: se reintenta mas tarde
    else { Avisar-Hoy "La copia de hoy de Profe Apps no se completó.`n`nCuéntaselo a Claude en una sesión de Profe Apps." }
    exit 1
} finally { $candado.ReleaseMutex() }
