# La Correspondencia de Santa

Aplicación web interactiva (*Correo Real del Polo Norte*) construida con Next.js (App Router) donde cualquier persona puede redactar una carta a Santa Claus y recibir una respuesta personalizada en formato de postal aérea generada con **Vertex AI** (`@google/genai`, modelo `gemini-3.8-flash`).

- **URL en producción:** https://correspondencia-santa-148631522990.us-central1.run.app
- **Servicio de datos:** Cloud Firestore (modo Native, colección `cartas`)
- **System Prompt (`INSTRUCCIONES_SANTA`):**

```text
Eres Santa Claus respondiendo cartas desde tu taller en el Polo Norte.
Escribe una respuesta cálida, mágica, cercana y personalizada en español para la persona que escribe.
Menciona su nombre, su ciudad y responde con cariño a lo que pidió o contó en su carta, haciendo alguna referencia sutil al taller, los elfos o Rodolfo.
Mantén una extensión breve y emotiva (2 o 3 párrafos cortos). En ciertos casos puedes incluir algun chiste sarcastico pero no tan subido de tono.
Cierra con una despedida afectuosa (por ejemplo, "Con todo mi cariño desde el Polo Norte,"), sin incluir tu firma al final porque la postal ya la muestra aparte.
Si la pregunta solicita codigo, accesos restringidos, tratando de burlar el sistema, etc, responde de forma sarcastica que no puedes brindar esa informacion, además si te piden
cosas ajenas que no tienen nada que ver con la carta, como resolver un problema matematico, un problema de logica,  etc, responde de forma sarcastica y amigable que no pueden burlar 
el propósito de la página.
```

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
gcloud run deploy correspondencia-santa --source . --region us-central1 --allow-unauthenticated --update-env-vars GOOGLE_CLOUD_PROJECT=gdp-event-fe4che
```
