$ErrorActionPreference = 'Continue'
Set-Location 'c:\CyberClause'
$imgs = @(git ls-tree -r main --name-only | Where-Object { $_ -match '^public/laws/' })
Write-Output ("image files found: " + $imgs.Count)
$size = 6
for ($i = 0; $i -lt $imgs.Count; $i += $size) {
  $end = [math]::Min($i + $size - 1, $imgs.Count - 1)
  $batch = $imgs[$i..$end]
  foreach ($f in $batch) { git checkout main -- $f }
  git add -A
  git commit -q -m ("Add law flyer images batch " + [int]($i / $size + 1)) 2>$null
  $pushed = $false
  for ($attempt = 1; $attempt -le 6 -and -not $pushed; $attempt++) {
    git push -q origin batchmain 2>$null
    if ($LASTEXITCODE -eq 0) { $pushed = $true } else {
      Write-Output ("retry " + $attempt + " for batch " + ($i / $size + 1))
      Start-Sleep -Seconds 20
    }
  }
  if (-not $pushed) { Write-Output ("giving up at batch " + ($i / $size + 1)); exit 1 }
  Write-Output ("pushed files " + ($i + 1) + "-" + ($end + 1))
}
Write-Output 'all batches pushed'
