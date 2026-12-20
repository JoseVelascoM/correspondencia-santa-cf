# La Correspondencia de Santa

Aplicación web interactiva (*Correo Real del Polo Norte*) construida con Next.js (App Router) donde cualquier persona puede redactar una carta a Santa Claus y recibir una respuesta personalizada en formato de postal aérea generada con **Vertex AI** (`@google/genai`, modelo `gemini-3.8-flash`).

---

## Requisitos previos

- **Node.js 24+** y **npm**
- **Google Cloud CLI (`gcloud`)** autenticado contra tu proyecto de Google Cloud (`<TU_PROJECT_ID>`)
- API de **Vertex AI** (`aiplatform.googleapis.com`) habilitada en el proyecto

---

## Cómo levantar el proyecto en local

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Configurar credenciales locales para Vertex AI (ADC):**
   El endpoint `POST /api/carta` usa `@google/genai` con `vertexai: true` (`location: "global"`). Para autenticarte desde tu máquina local ejecuta:
   ```bash
   gcloud auth application-default login
   ```

3. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

4. **Compilar y ejecutar en modo producción local (opcional):**
   ```bash
   npm run build
   npm run start
   ```

5. **Verificaciones de calidad:**
   ```bash
   npm run lint
   npx tsc --noEmit
   ```

---

## Cómo desplegar en Google Cloud Run

El proyecto incluye `output: "standalone"` en `next.config.ts` y un `Dockerfile` multi-etapa configurado para escuchar en `0.0.0.0:8080`.

### 1. Prerrequisitos en Google Cloud

- Selecciona el proyecto y habilita las APIs necesarias:
  ```bash
  gcloud config set project <TU_PROJECT_ID>
  gcloud services enable \
    run.googleapis.com \
    cloudbuild.googleapis.com \
    artifactregistry.googleapis.com \
    aiplatform.googleapis.com
  ```
- Asegúrate de que la cuenta de servicio que ejecuta el servicio en Cloud Run (por defecto la cuenta de cómputo de Compute Engine) tenga el rol **`roles/aiplatform.user`** para invocar modelos de Vertex AI.

### 2. Despliegue directo desde el código fuente

Cloud Build construye la imagen usando el `Dockerfile` del repositorio y la despliega directamente en Cloud Run (`us-central1`, puerto `8080`):

```bash
gcloud run deploy correspondencia-santa \
  --source . \
  --region us-central1 \
  --platform managed \
  --allow-unauthenticated \
  --port 8080
```
