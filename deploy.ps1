# ─────────────────────────────────────────────────────────────
# Despliegue de Nimbo (frontend + API) a Cloud Run vía Cloud Build.
# Windows / PowerShell.
#
# Uso:
#   ./deploy.ps1 -ProjectId mi-proyecto-gcp
#   ./deploy.ps1 -ProjectId mi-proyecto-gcp -Region us-central1
# ─────────────────────────────────────────────────────────────
param(
    [Parameter(Mandatory = $true)]
    [string]$ProjectId,
    [string]$Region = "us-central1",
    [string]$Repo   = "nimbo"
)

$ErrorActionPreference = "Stop"

Write-Host "==> Proyecto: $ProjectId  |  Región: $Region" -ForegroundColor Cyan
gcloud config set project $ProjectId | Out-Null

Write-Host "==> Habilitando APIs (run, cloudbuild, artifactregistry)..." -ForegroundColor Cyan
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com

Write-Host "==> Asegurando el repositorio de Artifact Registry '$Repo'..." -ForegroundColor Cyan
$exists = gcloud artifacts repositories describe $Repo --location $Region 2>$null
if (-not $exists) {
    gcloud artifacts repositories create $Repo `
        --repository-format docker `
        --location $Region `
        --description "Imágenes de Nimbo Solutions"
}

Write-Host "==> Construyendo y desplegando (Cloud Build)..." -ForegroundColor Cyan
gcloud builds submit --config cloudbuild.yaml `
    --substitutions "_REGION=$Region,_REPO=$Repo"

Write-Host "==> Listo. URLs de los servicios:" -ForegroundColor Green
gcloud run services list --platform managed --region $Region `
    --format "table(metadata.name, status.url)"
