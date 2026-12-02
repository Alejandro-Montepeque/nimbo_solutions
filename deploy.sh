#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────
# Despliegue de Nimbo (frontend + API) a Cloud Run vía Cloud Build.
# Linux / macOS.
#
# Uso:
#   ./deploy.sh PROJECT_ID [REGION] [REPO]
# ─────────────────────────────────────────────────────────────
set -euo pipefail

PROJECT_ID="${1:?Falta el PROJECT_ID. Uso: ./deploy.sh PROJECT_ID [REGION] [REPO]}"
REGION="${2:-us-central1}"
REPO="${3:-nimbo}"

echo "==> Proyecto: $PROJECT_ID  |  Región: $REGION"
gcloud config set project "$PROJECT_ID"

echo "==> Habilitando APIs (run, cloudbuild, artifactregistry)..."
gcloud services enable \
  run.googleapis.com \
  cloudbuild.googleapis.com \
  artifactregistry.googleapis.com

echo "==> Asegurando el repositorio de Artifact Registry '$REPO'..."
if ! gcloud artifacts repositories describe "$REPO" --location "$REGION" >/dev/null 2>&1; then
  gcloud artifacts repositories create "$REPO" \
    --repository-format docker \
    --location "$REGION" \
    --description "Imágenes de Nimbo Solutions"
fi

echo "==> Construyendo y desplegando (Cloud Build)..."
gcloud builds submit --config cloudbuild.yaml \
  --substitutions "_REGION=$REGION,_REPO=$REPO"

echo "==> Listo. URLs de los servicios:"
gcloud run services list --platform managed --region "$REGION" \
  --format "table(metadata.name, status.url)"
