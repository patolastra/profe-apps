# Recupera la ultima copia en una base aparte, en este computador, y la compara con lo copiado (deuda NP).
# No se conecta con la base real. -Dejar mantiene la base de prueba prendida para mirarla.
param([string]$Copia, [switch]$Dejar)
. (Join-Path $PSScriptRoot 'comun.ps1')
if (-not $Copia) { $Copia = (Get-ChildItem (Join-Path $C.Destino 'base\diarias') -Filter '*.dump' | Sort-Object Name | Select-Object -Last 1).FullName }
$info = Leer-Json ($Copia -replace '\.dump$', '.json')
if ((Md5 $Copia) -ne $info.md5) { throw 'El archivo de la copia cambio desde que se hizo' }
$dir = Join-Path $C.Privado ('prueba-' + (Get-Date -Format 'yyyyMMdd-HHmmss'))
$puerto = 55433; $cx = "host=127.0.0.1 port=$puerto user=postgres dbname=recuperada"
$r = Correr 'initdb.exe' @('-D', $dir, '-U', 'postgres', '-E', 'UTF8', '--locale=C', '-A', 'trust') ''
if ($r.Codigo -ne 0) { throw $r.Error }
$srv = Start-Process (Join-Path $C.Bin 'postgres.exe') -ArgumentList "-D `"$dir`" -p $puerto -c listen_addresses=127.0.0.1" -WindowStyle Hidden -PassThru -RedirectStandardError "$dir.log"
try {
    foreach ($n in 1..40) { Start-Sleep -Milliseconds 500; if ((Correr 'pg_isready.exe' @('-h', '127.0.0.1', '-p', "$puerto") '').Codigo -eq 0) { break } }
    if ($srv.HasExited) { throw 'La base de prueba no partio' }
    $sql = "create database recuperada;`n" + (($info.roles | Where-Object { $_ -ne 'postgres' } | ForEach-Object { 'create role "' + $_ + '";' }) -join "`n")
    [void](Consultar $sql '' "host=127.0.0.1 port=$puerto user=postgres dbname=postgres")
    $r = Correr 'pg_restore.exe' @('-d', $cx, $Copia) ''
    $errores = @([regex]::Matches($r.Error, '(?m)^pg_restore: error: .*') | ForEach-Object { $_.Value.Trim() })
    $h = Huellas '' $cx
    $mal = @(); $bien = 0; $filas = 0
    foreach ($p in $info.tablas.PSObject.Properties) {
        $x = $h[$p.Name]
        if (-not $x) { $mal += "$($p.Name): no se recupero" }
        elseif ($x.huella -eq $p.Value.huella) { $bien++; $filas += $x.filas }
        elseif (-not $p.Value.quieta) { $mal += "$($p.Name): cambio mientras se copiaba ($($x.filas) de $($p.Value.filas))" }
        else { $mal += "$($p.Name): distinta ($($x.filas) de $($p.Value.filas))" }
    }
    Anotar "PRUEBA $(Split-Path -Leaf $Copia): $bien tablas identicas ($filas registros), $($mal.Count) con diferencias"
    $mal | ForEach-Object { "  - $_" }
    "Detalles que no se pudieron rehacer aqui: $($errores.Count)"
    $errores | Select-Object -First 25 | ForEach-Object { "    $_" }

    # Archivos: cada uno se vuelve a leer entero y se compara con la huella que tenia en la app.
    $idx = Leer-Indice (Join-Path $C.Destino 'archivos\_indice.json')
    $enBase = @((Consultar "select coalesce(json_agg(bucket_id || '/' || name), '[]') from storage.objects where metadata is not null;" '' $cx) | ConvertFrom-Json | ForEach-Object { $_ })
    $ok = 0; $sinHuella = 0; $fmal = @()
    foreach ($k in $enBase) { if (-not $idx[$k]) { $fmal += "${k}: esta en la base y no en la copia" } }
    foreach ($k in $idx.Keys) {
        $v = $idx[$k]; $ruta = Join-Path $C.Destino ('archivos\' + $v.local)
        if (-not (Test-Path -LiteralPath $ruta)) { $fmal += "${k}: falta" }
        elseif ((Get-Item -LiteralPath $ruta).Length -ne $v.peso) { $fmal += "${k}: peso distinto" }
        elseif ($v.etag -notmatch '^[0-9a-f]{32}$') { $sinHuella++; $ok++ }
        elseif ((Md5 $ruta) -ne $v.etag) { $fmal += "${k}: contenido distinto" }
        else { $ok++ }
    }
    Anotar "PRUEBA archivos: $ok correctos ($sinHuella comparados solo por peso), $($fmal.Count) con problemas"
    $fmal | Select-Object -First 10 | ForEach-Object { "  - $_" }
    $fallo = [bool]($mal.Count + $fmal.Count)
    if (-not $fallo) { Escribir-Json (Join-Path $C.Privado 'prueba.json') @{ fecha = (Get-Date -Format 'yyyy-MM-dd'); tablas = $bien; registros = $filas; archivos = $ok } }
} finally {
    if ($Dejar) { "PRENDIDA en el puerto $puerto (proceso $($srv.Id)), carpeta $dir" }
    else {
        [void](Correr 'pg_ctl.exe' @('stop', '-D', $dir, '-m', 'fast') '')
        $srv.WaitForExit(20000) | Out-Null
        if ($dir -like (Join-Path $C.Privado 'prueba-*')) { Remove-Item -LiteralPath $dir -Recurse -Force; Remove-Item -LiteralPath "$dir.log" -ErrorAction SilentlyContinue }
    }
}
if ($fallo) { exit 1 }
