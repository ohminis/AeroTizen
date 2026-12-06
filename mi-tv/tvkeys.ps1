param([Parameter(Mandatory)][string]$Ip, [string[]]$Keys = @('KEY_1','KEY_2','KEY_3','KEY_4','KEY_5'))
$ErrorActionPreference = 'Stop'
$tokenFile = Join-Path $PSScriptRoot 'tv-token.txt'
if (-not ('TvTrust' -as [type])) {
  Add-Type -TypeDefinition @"
using System.Net.Security; using System.Security.Cryptography.X509Certificates;
public static class TvTrust { public static bool Ok(object s, X509Certificate c, X509Chain ch, SslPolicyErrors e) { return true; } }
"@
}
[System.Net.ServicePointManager]::ServerCertificateValidationCallback = [System.Delegate]::CreateDelegate([System.Net.Security.RemoteCertificateValidationCallback], [TvTrust].GetMethod('Ok'))

$name = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes('PC Remote'))
$uri = "wss://${Ip}:8002/api/v2/channels/samsung.remote.control?name=$name"
if (Test-Path $tokenFile) { $uri += "&token=$((Get-Content $tokenFile -Raw).Trim())" }

$ws = New-Object System.Net.WebSockets.ClientWebSocket
$ct = [Threading.CancellationToken]::None
[System.Net.ServicePointManager]::SecurityProtocol = [System.Net.SecurityProtocolType]::Tls12
try { $ws.ConnectAsync([Uri]$uri, $ct).Wait() } catch { $e = $_.Exception; while ($e.InnerException) { $e = $e.InnerException; Write-Output "-> $($e.GetType().Name): $($e.Message)" }; exit 1 }

function Receive-Msg([int]$timeoutMs) {
  $buf = New-Object byte[] 16384
  $seg = New-Object System.ArraySegment[byte] -ArgumentList (,$buf)
  $sb = New-Object Text.StringBuilder
  do {
    $t = $ws.ReceiveAsync($seg, $ct)
    if (-not $t.Wait($timeoutMs)) { return $null }
    [void]$sb.Append([Text.Encoding]::UTF8.GetString($buf, 0, $t.Result.Count))
  } while (-not $t.Result.EndOfMessage)
  $sb.ToString()
}

Write-Output 'Esperando que aceptes en la tele (hasta 60 s)...'
$msg = Receive-Msg 60000
if (-not $msg) { Write-Output 'Sin respuesta de la tele.'; exit 1 }
$obj = $msg | ConvertFrom-Json
Write-Output "Evento: $($obj.event)"
if ($obj.event -ne 'ms.channel.connect') { Write-Output $msg; exit 1 }
if ($obj.data.token) { Set-Content -Path $tokenFile -Value $obj.data.token -Encoding ascii; Write-Output 'Permiso guardado.' }

foreach ($k in $Keys) {
  $payload = @{ method = 'ms.remote.control'; params = @{ Cmd = 'Click'; DataOfCmd = $k; Option = 'false'; TypeOfRemote = 'SendRemoteKey' } } | ConvertTo-Json -Compress
  $bytes = [Text.Encoding]::UTF8.GetBytes($payload)
  $ws.SendAsync((New-Object System.ArraySegment[byte] -ArgumentList (,$bytes)), 'Text', $true, $ct).Wait()
  Write-Output "Enviado $k"
  Start-Sleep -Milliseconds 600
}
$ws.Dispose()

