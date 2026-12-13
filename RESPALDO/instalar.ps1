# Deja el respaldo andando solo en este computador (deuda NP). Se puede volver a correr sin problema.
$ErrorActionPreference = 'Stop'
$guion = Join-Path $PSScriptRoot 'respaldo.ps1'
$yo = New-ScheduledTaskPrincipal -UserId "$env:USERDOMAIN\$env:USERNAME" -LogonType Interactive -RunLevel Limited
$aj = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -MultipleInstances IgnoreNew -ExecutionTimeLimit (New-TimeSpan -Hours 6)
function Accion($modo) { New-ScheduledTaskAction -Execute 'conhost.exe' -Argument "--headless powershell.exe -NoProfile -ExecutionPolicy Bypass -File `"$guion`" -Modo $modo" }
# A las 13:00; si no hay internet reintenta cada 2 horas, y si el computador estaba apagado parte al prenderlo.
$t = New-ScheduledTaskTrigger -Daily -At '13:00'
$t.Repetition = (New-ScheduledTaskTrigger -Once -At '13:00' -RepetitionInterval (New-TimeSpan -Hours 2) -RepetitionDuration (New-TimeSpan -Hours 10)).Repetition
Register-ScheduledTask -TaskName 'Profe Apps - respaldo diario' -Action (Accion 'Copiar') -Trigger $t -Principal $yo -Settings $aj -Force | Out-Null
$l = New-ScheduledTaskTrigger -AtLogOn -User "$env:USERDOMAIN\$env:USERNAME"; $l.Delay = 'PT20M'
Register-ScheduledTask -TaskName 'Profe Apps - aviso de respaldo' -Action (Accion 'Revisar') -Trigger $l -Principal $yo -Settings $aj -Force | Out-Null
Get-ScheduledTask -TaskName 'Profe Apps*' | ForEach-Object { '{0}: {1}' -f $_.TaskName, $_.State }
