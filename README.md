# Nimbo Solutions — Landing

Landing page de conversión para **Nimbo Solutions** (estudio de tecnología).
El objetivo único es que una empresa **escriba para cotizar** su proyecto (por
WhatsApp o formulario).

Construida como **monorepo** con dos piezas, ambas en **Docker** y desplegadas en
**Google Cloud Run**:

- **`frontend/`** — SPA con **Vite + React + TypeScript + Tailwind CSS v4**.
  Servida como estáticos con Nginx. Conserva el diseño aprobado (estilo atrevido
  con color, modo claro/oscuro, colores de marca).
- **`backend/`** — API con **NestJS (Node + TypeScript)**. Recibe el formulario de
  cotización (`POST /api/quotes`) y lo envía por correo (SMTP opcional).

> El contexto completo del proyecto está en
> [`CONTEXTO-NIMBO-SOLUTIONS.md`](CONTEXTO-NIMBO-SOLUTIONS.md).
> El `index.html` de la raíz es el **diseño original** del que se migró; queda como
> referencia (ya no se despliega).

---

## Estructura

```
.
├── frontend/              # Vite + React + TS + Tailwind  (Nginx en Docker)
│   ├── src/components/     # Hero, Servicios, Misión/Visión, FAQ, Cotización…
│   ├── src/lib/            # api.ts (fetch al backend), theme.ts, site.ts
│   ├── nginx/              # config de Nginx (escucha en $PORT)
│   └── Dockerfile
├── backend/               # NestJS (Node en Docker)
│   ├── src/quotes/         # controller + service + DTO del formulario
│   ├── src/health.controller.ts
│   └── Dockerfile
├── docker-compose.yml     # front + back en local, como en producción
├── cloudbuild.yaml        # pipeline: build + deploy de los 2 servicios a Cloud Run
├── deploy.ps1 / deploy.sh # despliegue en un comando
└── CONTEXTO / index.html  # contexto y diseño original (referencia)
```

---

## Desarrollo en local

Necesitas **Node 20+**. En dos terminales:

```powershell
# API (NestJS) en http://localhost:8081
cd backend
npm install
npm run start:dev
```

```powershell
# Frontend (Vite) en http://localhost:5173
cd frontend
npm install
npm run dev
```

El frontend en dev llama a `/api/...` y Vite lo redirige al backend
(`http://localhost:8081`, configurable con `API_PROXY_TARGET`). Así no hay CORS.

### O con Docker (igual que en producción)

```powershell
docker compose up --build
```

- Frontend: **http://localhost:8080**
- API: **http://localhost:8081** (health: `/_health`)

---

## En vivo

- **Sitio (dominio propio):** https://nimbo-solutions.alejandromontepeque.dev
- **Frontend (Cloud Run):** https://nimbo-frontend-qvzttkhtmq-uc.a.run.app
- **API:** https://nimbo-api-qvzttkhtmq-uc.a.run.app
- Proyecto GCP: `nimbo-solutions` · Región: `us-central1`

## Despliegue continuo (CI/CD con GitHub Actions)

Cada **push a `main`** dispara [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml),
que construye las imágenes de `frontend` y `backend` y las despliega en Cloud Run
(API primero, luego el frontend apuntando a la URL del API, y por último ajusta el
CORS). **No hay que hacer nada manual.**

La autenticación es **sin llaves** (Workload Identity Federation): GitHub se identifica
ante GCP con un token OIDC de corta duración, restringido al repositorio
`Alejandro-Montepeque/nimbo_solutions`. No hay ningún secreto ni JSON de credenciales
guardado en GitHub.

Infraestructura que ya quedó creada en GCP (una sola vez):
- Cuenta de servicio `github-deployer@nimbo-solutions.iam.gserviceaccount.com`
  con roles `run.admin`, `artifactregistry.writer`, `iam.serviceAccountUser`.
- Workload Identity Pool `github-pool` + provider OIDC `github-provider`.

> Para ver los despliegues: pestaña **Actions** del repo en GitHub.
> También puedes lanzarlo a mano desde ahí con **Run workflow** (workflow_dispatch).

## Desplegar a mano (alternativa / primera vez)

Se despliegan **dos servicios**: `nimbo-api` y `nimbo-frontend`. El pipeline
despliega primero el API, toma su URL, construye el frontend apuntando a ella, lo
despliega y al final restringe el CORS del API al dominio del frontend.

### Requisitos
- Cuenta de Google Cloud con **facturación activada**.
- [SDK de gcloud](https://cloud.google.com/sdk/docs/install) instalado y con sesión:
  ```powershell
  gcloud auth login
  ```
- El `PROJECT_ID` de tu proyecto.

### Despliegue en un comando

**Windows (PowerShell):**
```powershell
./deploy.ps1 -ProjectId TU_PROJECT_ID
```

**Linux / macOS:**
```bash
./deploy.sh TU_PROJECT_ID
```

El script habilita las APIs, crea el repositorio de Artifact Registry si falta, y
lanza `gcloud builds submit --config cloudbuild.yaml`. Al terminar imprime las URLs
de ambos servicios.

### Preparar el proyecto GCP (si prefieres hacerlo a mano)

```powershell
gcloud config set project TU_PROJECT_ID
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com
gcloud artifacts repositories create nimbo --repository-format=docker --location=us-central1
gcloud builds submit --config cloudbuild.yaml
```

### Despliegue automático en cada push
En la consola de GCP → **Cloud Build → Triggers**, conecta este repositorio y apunta
el trigger a `cloudbuild.yaml` (rama `main`).

---

## Configuración (variables)

### Frontend (en build — `--build-arg` o `.env` de Vite)
| Variable          | Para qué                                            |
|-------------------|-----------------------------------------------------|
| `VITE_API_URL`    | URL del API. En prod la pone el pipeline solo.      |
| `VITE_WHATSAPP`   | Número de WhatsApp con código de país (solo dígitos).|
| `VITE_EMAIL`      | Correo de contacto que se muestra.                  |
| `VITE_LINKEDIN`   | URL de LinkedIn.                                    |

### Backend (en runtime — variables de entorno de Cloud Run)
| Variable       | Para qué                                                       |
|----------------|----------------------------------------------------------------|
| `CORS_ORIGIN`  | Origen(es) permitido(s). El pipeline lo fija al frontend.      |
| `SMTP_HOST`    | Servidor SMTP. **Sin esto, la API registra la cotización en logs (modo demo) y no envía correo.** |
| `SMTP_PORT`    | Puerto SMTP (por defecto 587).                                 |
| `SMTP_USER` / `SMTP_PASS` | Credenciales SMTP.                                  |
| `QUOTE_TO`     | Correo donde recibir las cotizaciones.                         |

Para activar el correo tras desplegar:
```powershell
gcloud run services update nimbo-api --region us-central1 `
  --update-env-vars SMTP_HOST=smtp.tu-proveedor.com,SMTP_USER=usuario,SMTP_PASS=clave,QUOTE_TO=cotizaciones@nimbosolutions.com
```

---

## Pendientes antes de producción
- [ ] Poner el **número de WhatsApp real** (`VITE_WHATSAPP`).
- [ ] Configurar **SMTP** en el API para recibir las cotizaciones por correo.
- [ ] Definir el **correo oficial** (`VITE_EMAIL`) y el **LinkedIn** (`VITE_LINKEDIN`).
- [ ] Reemplazar el **logo provisional** (SVG en `frontend/src/components/Logo.tsx`).
- [ ] (Opcional) Asociar un **dominio propio** al servicio `nimbo-frontend`
      (Cloud Run → *Manage custom domains*).
