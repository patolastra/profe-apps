# Ventana para escribir la clave de la base. La comprueba y la guarda cifrada en este computador (deuda NP).
#   -Archivos   pide en cambio la llave para respaldar las fotos y audios cerrados (deuda NT)
param([switch]$Archivos)
. (Join-Path $PSScriptRoot 'comun.ps1')
Add-Type -AssemblyName System.Windows.Forms, System.Drawing
[Windows.Forms.Application]::EnableVisualStyles()
$f = New-Object Windows.Forms.Form -Property @{ Text = 'Respaldo de Profe Apps'; ClientSize = '440,190'; StartPosition = 'CenterScreen'; FormBorderStyle = 'FixedDialog'; MaximizeBox = $false; MinimizeBox = $false; TopMost = $true; Font = New-Object Drawing.Font('Segoe UI', 10) }
$t = New-Object Windows.Forms.Label -Property @{ Text = $(if ($Archivos) { 'Pega aquí la llave secreta de Supabase (Secret key, empieza con sb_secret_):' } else { 'Pega aquí la contraseña de la base de datos que creaste en Supabase:' }); Location = '20,18'; Size = '400,44' }
$p = New-Object Windows.Forms.TextBox -Property @{ Location = '20,66'; Size = '400,28'; UseSystemPasswordChar = $true }
$m = New-Object Windows.Forms.Label -Property @{ Location = '20,102'; Size = '400,36' }
$b = New-Object Windows.Forms.Button -Property @{ Text = 'Guardar'; Location = '320,144'; Size = '100,32' }
$f.Controls.AddRange(@($t, $p, $m, $b)); $f.AcceptButton = $b
$b.Add_Click({
    $x = $p.Text.Trim()
    if (-not $x) { return }
    $b.Enabled = $false; $m.ForeColor = 'Black'; $m.Text = 'Comprobando…'; $f.Refresh()
    try {
        if ($Archivos) {
            if ($x -notlike 'sb_secret_*') { throw 'CLAVE: no es la llave secreta' }
            $k = Consultar "select bucket_id || '/' || name from storage.objects where metadata is not null and bucket_id <> 'repertorio-assets' order by (metadata->>'size')::bigint limit 1;" (Leer-Clave)
            try { [void](Web-Cerrada $x).DownloadData((Url-Cerrada $k.Trim())) }
            catch [Net.WebException] { if ($_.Exception.Response) { throw 'CLAVE: no la acepta' } else { throw } }
            catch { if ($_.Exception.GetBaseException().Response) { throw 'CLAVE: no la acepta' } else { throw } }
        } else { [void](Consultar 'select 1;' $x) }
        $s = New-Object Security.SecureString; foreach ($c1 in $x.ToCharArray()) { $s.AppendChar($c1) }
        if ($Archivos) { Guardar-Clave $s $ArchClaveArch } else { Guardar-Clave $s }
        $p.Text = ''; $f.DialogResult = 'OK'; $f.Close()
    } catch {
        $m.ForeColor = 'Firebrick'
        $m.Text = if ($_.Exception.Message -like 'CLAVE:*') { if ($Archivos) { 'Supabase no reconoce esa llave. Debe ser la Secret key, completa.' } else { 'Supabase no reconoce esa contraseña. Si la acabas de crear, espera un minuto y prueba de nuevo.' } } else { 'No se pudo conectar. Revisa internet y prueba de nuevo.' }
        $b.Enabled = $true; $p.Focus()
    }
})
if ($f.ShowDialog() -eq 'OK') {
    [void](Anotar 'Clave guardada')
    [void][Windows.Forms.MessageBox]::Show('Listo: funciona y quedó guardada cifrada. Vuelve a Claude.', 'Respaldo de Profe Apps')
    'CLAVE GUARDADA'
} else { 'SIN CLAVE' }
