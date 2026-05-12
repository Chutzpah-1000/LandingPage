$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$envPath = Join-Path $root ".env"
$sqlPath = Join-Path $root "supabase\create_test_table.sql"

if (!(Test-Path $envPath)) {
  throw "Missing .env file: $envPath"
}

if (!(Test-Path $sqlPath)) {
  throw "Missing SQL file: $sqlPath"
}

$vars = @{}
Get-Content $envPath | ForEach-Object {
  if ($_ -match '^\s*([^#][^=]+)=(.*)$') {
    $vars[$matches[1].Trim()] = $matches[2].Trim()
  }
}

$projectRef = $vars["SUPABASE_PROJECT_ID"]
$accessToken = $vars["SUPABASE_ACCESS_TOKEN"]
$serviceRoleKey = $vars["SUPABASE_SERVICE_ROLE_KEY"]
$projectUrl = $vars["NEXT_PUBLIC_SUPABASE_URL"].TrimEnd("/")

if ([string]::IsNullOrWhiteSpace($projectRef)) {
  throw "SUPABASE_PROJECT_ID is empty."
}

if ([string]::IsNullOrWhiteSpace($accessToken)) {
  throw "SUPABASE_ACCESS_TOKEN is empty. Add it to LandingPage\.env first."
}

$query = Get-Content $sqlPath -Raw
$body = @{ query = $query } | ConvertTo-Json -Depth 4

$managementUrl = "https://api.supabase.com/v1/projects/$projectRef/database/query"
Invoke-RestMethod `
  -Uri $managementUrl `
  -Method Post `
  -Headers @{
    Authorization = "Bearer $accessToken"
    "Content-Type" = "application/json"
  } `
  -Body $body | Out-Null

Write-Output "create_table=ok"

if (![string]::IsNullOrWhiteSpace($projectUrl) -and ![string]::IsNullOrWhiteSpace($serviceRoleKey)) {
  $verifyUrl = "$projectUrl/rest/v1/test?select=id&limit=1"
  $response = Invoke-WebRequest `
    -Uri $verifyUrl `
    -Method Get `
    -Headers @{
      apikey = $serviceRoleKey
      Authorization = "Bearer $serviceRoleKey"
    } `
    -TimeoutSec 20

  Write-Output "verify_status=$($response.StatusCode)"
  Write-Output "test_table_exists=true"
}
