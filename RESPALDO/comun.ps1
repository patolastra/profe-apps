# Respaldo de Profe Apps - piezas comunes (deuda NP). No lleva ninguna clave.
$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$raiz = Split-Path -Parent $PSScriptRoot
$C = @{
    Servidor = 'aws-1-sa-east-1.pooler.supabase.com'; Puerto = 5432
    Usuario  = 'postgres.bfinpxcwcsteintikrtt'; Base = 'postgres'; Ssl = 'require'
    Url      = 'https://bfinpxcwcsteintikrtt.supabase.co'
    Bin      = 'C:\Users\Pato\APPS\HERRAMIENTAS\postgresql-17\pgsql\bin'
    Destino  = 'C:\Users\Pato\APPS\RESPALDOS\PROFE-APPS'
    Privado  = 'C:\Users\Pato\.profe-respaldo'      # clave cifrada, estado y registro: ni GitHub ni Drive
    Locales  = @((Join-Path $raiz 'MATERIAL CLASE'), (Join-Path $raiz '_respaldos'))
    Diarias  = 30; TopeGB = 10; DiasAviso = 3; Avisos = $true
}
# Solo para pruebas: un archivo .json que cambia lo de arriba.
if ($env:PROFE_RESPALDO_CONFIG) {
    $o = Get-Content -Raw -Encoding UTF8 $env:PROFE_RESPALDO_CONFIG | ConvertFrom-Json
    foreach ($p in $o.PSObject.Properties) { $C[$p.Name] = $p.Value }
}
$UTF8 = New-Object Text.UTF8Encoding($false)
foreach ($d in $C.Destino, $C.Privado) { [void][IO.Directory]::CreateDirectory($d) }
$ArchClave = Join-Path $C.Privado 'clave.txt'
$ArchClaveArch = Join-Path $C.Privado 'clave-archivos.txt'      # para leer los depositos cerrados (deuda NT)
$ArchEstado = Join-Path $C.Privado 'estado.json'

function Anotar([string]$t) {
    $l = '{0:yyyy-MM-dd HH:mm:ss}  {1}' -f (Get-Date), $t
    [IO.File]::AppendAllText((Join-Path $C.Privado 'registro.txt'), $l + "`r`n", $UTF8)
    Write-Output $l
}
# Distingue mayusculas: en la app 'x.mid' y 'x.MID' son archivos distintos.
function Tabla-Exacta { New-Object Collections.Hashtable ([StringComparer]::Ordinal) }
function Escribir-Indice($ruta, $idx) {
    Escribir-Json $ruta @{ archivos = @($idx.Keys | Sort-Object | ForEach-Object { $v = $idx[$_]; @{ clave = $_; local = $v.local; etag = $v.etag; peso = $v.peso; borrado = $v.borrado } }) }
}
function Leer-Indice($ruta) {
    $idx = Tabla-Exacta; $j = Leer-Json $ruta
    if ($j) { foreach ($v in $j.archivos) { $idx[$v.clave] = @{ local = $v.local; etag = $v.etag; peso = $v.peso; borrado = $v.borrado } } }
    $idx
}
function Escribir-Json($ruta, $obj) {
    $tmp = "$ruta.tmp"
    [IO.File]::WriteAllText($tmp, (ConvertTo-Json $obj -Depth 8), $UTF8)
    Move-Item -LiteralPath $tmp -Destination $ruta -Force
}
function Leer-Json($ruta) { if (Test-Path -LiteralPath $ruta) { [IO.File]::ReadAllText($ruta, $UTF8) | ConvertFrom-Json } }

# La clave se cifra con la cuenta de Windows de Pato: copiada a otro computador no sirve.
function Guardar-Clave([Security.SecureString]$s, [string]$arch = $ArchClave) { [IO.File]::WriteAllText($arch, (ConvertFrom-SecureString $s), $UTF8) }
function Leer-Clave([string]$arch = $ArchClave) {
    if (-not (Test-Path $arch)) { throw "CLAVE: falta escribir $(Split-Path -Leaf $arch)" }
    $s = ConvertTo-SecureString ([IO.File]::ReadAllText($arch).Trim())
    (New-Object Management.Automation.PSCredential('x', $s)).GetNetworkCredential().Password
}

# Corre un programa de PostgreSQL. La clave va por el entorno del proceso, nunca en la linea de comandos.
function Correr([string]$exe, [string[]]$lista, [string]$clave, [string]$entrada) {
    $i = New-Object Diagnostics.ProcessStartInfo
    $i.FileName = Join-Path $C.Bin $exe
    $i.Arguments = ($lista | ForEach-Object { '"' + ($_ -replace '"', '\"') + '"' }) -join ' '
    $i.UseShellExecute = $false; $i.CreateNoWindow = $true
    $i.RedirectStandardOutput = $true; $i.RedirectStandardError = $true; $i.RedirectStandardInput = $true
    $i.StandardOutputEncoding = $UTF8; $i.StandardErrorEncoding = $UTF8
    $i.EnvironmentVariables['PGPASSWORD'] = $clave
    $i.EnvironmentVariables['PGCLIENTENCODING'] = 'UTF8'
    $i.EnvironmentVariables['PGCONNECT_TIMEOUT'] = '20'
    $i.EnvironmentVariables['PGTZ'] = 'UTC'
    $i.EnvironmentVariables['LC_ALL'] = 'C'; $i.EnvironmentVariables['LC_MESSAGES'] = 'C'   # mensajes en ingles: asi los reconoce Fallo
    $p = [Diagnostics.Process]::Start($i)
    $so = $p.StandardOutput.ReadToEndAsync(); $se = $p.StandardError.ReadToEndAsync()
    if ($entrada) { $b = $UTF8.GetBytes($entrada); $p.StandardInput.BaseStream.Write($b, 0, $b.Length) }
    $p.StandardInput.Close(); $p.WaitForExit()
    [pscustomobject]@{ Codigo = $p.ExitCode; Salida = $so.Result; Error = $se.Result }
}
# Direccion de un archivo de la app por la puerta con llave, y la conexion que la lleva (nunca en la linea de comandos).
function Url-Cerrada([string]$k) { "$($C.Url)/storage/v1/object/authenticated/" + (($k.Split('/') | ForEach-Object { [Uri]::EscapeDataString($_) }) -join '/') }
function Web-Cerrada([string]$llave) {
    $w = New-Object Net.WebClient
    $w.Headers['apikey'] = $llave; $w.Headers['Authorization'] = "Bearer $llave"
    $w
}
function Conexion { "host=$($C.Servidor) port=$($C.Puerto) user=$($C.Usuario) dbname=$($C.Base) sslmode=$($C.Ssl)" }
function Fallo([string]$que, $r) {
    $e = $r.Error.Trim()
    if ($e -match 'password authentication failed') { throw "CLAVE: la base no acepta la clave guardada" }
    if ($e -match 'could not translate host|could not connect|timeout expired|Connection refused|Network is unreachable|connection to server .* failed') { throw "RED: $e" }
    throw "${que}: $e"
}
function Consultar([string]$sql, [string]$clave, [string]$conexion = (Conexion)) {
    $r = Correr 'psql.exe' @('-X', '-q', '-At', '-v', 'ON_ERROR_STOP=1', '-d', $conexion, '-f', '-') $clave $sql
    if ($r.Codigo -ne 0) { Fallo 'Consulta' $r }
    $r.Salida
}

# Filas y huella del contenido de cada tabla: sirve para comparar la copia con el original.
$SqlHuellas = @'
set statement_timeout = 0; set timezone = 'UTC'; set extra_float_digits = 1;
select coalesce(json_agg(json_build_object('t', t, 'n', (xpath('//n/text()', x))[1]::text, 'h', (xpath('//h/text()', x))[1]::text) order by t), '[]')
from (select n.nspname || '.' || c.relname as t,
        query_to_xml(format('select count(*) as n, md5(coalesce(string_agg(md5(r::text), '''' order by md5(r::text) collate "C"), '''')) as h from only %I.%I r', n.nspname, c.relname), false, true, '') as x
      from pg_class c join pg_namespace n on n.oid = c.relnamespace
      where c.relkind = 'r' and n.nspname in ('public', 'storage', 'auth') and has_table_privilege(c.oid, 'select')) q;
'@
function Huellas([string]$clave, [string]$conexion = (Conexion)) {
    $h = @{}
    foreach ($f in ((Consultar $SqlHuellas $clave $conexion) | ConvertFrom-Json)) { $h[$f.t] = @{ filas = [long]$f.n; huella = $f.h } }
    $h
}
function Md5([string]$ruta) { (Get-FileHash -LiteralPath $ruta -Algorithm MD5).Hash.ToLower() }

function Avisar([string]$texto) {
    Anotar "AVISO: $texto"
    if (-not $C.Avisos) { return }
    # Se cierra sola a las 3 horas, para no trabar la copia siguiente (48 = advertencia, 4096 = encima de todo).
    [void](New-Object -ComObject WScript.Shell).Popup($texto, 10800, 'Respaldo de Profe Apps', 48 + 4096)
}
