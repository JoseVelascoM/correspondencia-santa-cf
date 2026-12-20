# SPEC — La Correspondencia de Santa

## 1. Objetivo

**La Correspondencia de Santa** es una aplicación web interactiva con temática navideña editorial (*Correo Real del Polo Norte*) que permite a cualquier persona redactar una carta dirigida a Santa Claus, enviarla al servidor y recibir de inmediato una respuesta personalizada en formato de postal aérea, además de consultar las cartas enviadas recientemente.

La aplicación está diseñada desde el inicio para ejecutarse en producción como un contenedor ligero en **Google Cloud Run**.

---

## 2. Stack técnico

- **Framework:** Next.js `16.5.1` (App Router, Turbopack, modo `output: "standalone"`)
- **Lenguaje:** TypeScript `^5`
- **UI y Estilos:** React `19.3.1`, Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`)
- **Tipografías:** `Fraunces` (editorial serif), `Plus Jakarta Sans` (sans-serif) y `Caveat` (manuscrita para la firma de Santa) mediante `next/font/google`
- **Runtime / Contenedor:** Node.js `24-alpine` en Docker multi-etapa escuchando en `0.0.0.0:8080`
- **Calidad de código:** ESLint (`eslint-config-next`)

---

## 3. Funcionalidades

### 3.1. Formulario de correspondencia (Panel izquierdo)
- Tres campos obligatorios: **Tu nombre**, **Tu ciudad** y **Tu carta para Santa**.
- Validación en cliente y servidor: ningún campo puede enviarse vacío y la carta tiene un límite máximo de **500 caracteres** (`MAX_CARTA_LENGTH`), con contador en vivo (`0/500`).
- **Chips de sugerencias rápidas** que permiten rellenar o complementar el texto de la carta con un clic.
- Botón **"Enviar carta al Polo Norte"** con estado de carga mientras se procesa la solicitud.

### 3.2. Postal de Santa (Panel derecho — pestaña *"Postal de Santa"*)
- Durante el envío muestra el estado de carga *"Los elfos están entregando tu carta..."*.
- Despliega la respuesta de Santa en una tarjeta con estética de postal aérea: borde rayado rojo/verde pino, matasellos circular del Polo Norte, sello de lacre SVG, extracto de la carta enviada, firma manuscrita **"Santa Claus, Polo Norte"** y registro postal con fecha y hora.

### 3.3. Cartas recientes (Panel derecho — pestaña *"Cartas recientes"*)
- Consulta `GET /api/carta` para listar las cartas enviadas recientemente en orden cronológico inverso.
- Permite actualizar la lista manualmente y seleccionar cualquier carta del historial para volver a visualizar su postal en la pestaña principal.

### 3.4. Pie de página
- Banda de ancho completo al final de la página con fondo sutil diferenciado y el texto centrado `"Made with love by @JoseVelascoM"` flanqueado por líneas punteadas.

---

## 4. Estructura de archivos

```text
correspondencia-santa/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── carta/
│   │   │       └── route.ts          # Endpoints POST (crear/responder) y GET (listar)
│   │   ├── globals.css               # Paleta nieve, textura de papel y borde aéreo
│   │   ├── layout.tsx                # Tipografías Fraunces + Plus Jakarta Sans y metadata
│   │   └── page.tsx                  # Página principal
│   ├── components/
│   │   ├── CartasRecientes.tsx       # Lista interactiva del buzón de cartas recientes
│   │   ├── CorrespondenciaApp.tsx    # Contenedor cliente en dos paneles y estado de UI
│   │   ├── NieveFondo.tsx            # Animación sutil de nieve GPU-composited en el fondo
│   │   └── PostalSanta.tsx           # Vista de postal aérea, sello y firma manuscrita
│   └── lib/
│       ├── santa.ts                  # Tipos, MAX_CARTA_LENGTH y generarRespuesta()
│       └── store.ts                  # Almacenamiento en memoria (guardarCarta, listarCartas)
├── .dockerignore                     # Excluye node_modules, .next, .git y .env*
├── .gcloudignore                     # Excluye artefactos locales para gcloud builds/deploy
├── .gitignore                        # Estándar Next.js + exclusión de .env*
├── Dockerfile                        # Build multi-etapa para Cloud Run (0.0.0.0:8080)
├── next.config.ts                    # output: "standalone" y configuración Turbopack
├── package.json
├── SPEC.md
└── tsconfig.json
```

---

## 5. Cómo correr en local

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Ejecutar en modo desarrollo:**
   ```bash
   npm run dev
   ```
   Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

3. **Compilar y correr en modo producción local:**
   ```bash
   npm run build
   npm run start
   ```

4. **Verificaciones disponibles:**
   ```bash
   npm run lint
   npx tsc --noEmit
   ```

---

## 6. Cómo desplegar en Cloud Run

El proyecto incluye `output: "standalone"` en `next.config.ts`, un `Dockerfile` multi-etapa configurado en `HOSTNAME=0.0.0.0` y `PORT=8080`, y los archivos `.dockerignore` y `.gcloudignore`.

### Opción A: Despliegue directo desde el código fuente
```bash
gcloud run deploy correspondencia-santa \
  --source . \
  --region us-central1 \
  --platform managed \
  --allow-unauthenticated \
  --port 8080
```

### Opción B: Construir imagen con Docker y desplegar
```bash
docker build -t correspondencia-santa .
docker run -p 8080:8080 correspondencia-santa
```
Para subirla a Artifact Registry y desplegar en Cloud Run, etiqueta la imagen con tu repositorio de Artifact Registry, haz `docker push` y ejecuta `gcloud run deploy --image ... --port 8080`.

---

## 7. Decisiones tomadas

- **Respuestas prediseñadas sin IA por ahora:** `generarRespuesta({ nombre, ciudad, carta })` en `src/lib/santa.ts` selecciona entre 5 plantillas cálidas en español utilizando un hash determinista del contenido, interpolando nombre, ciudad y menciones a los elfos, Rodolfo y el trineo. El endpoint `POST /api/carta` la invoca con `await`, lo que permite reemplazarla por una llamada asíncrona a un modelo de IA sin cambiar la API ni la interfaz.
- **Almacenamiento en memoria del servidor:** `src/lib/store.ts` guarda hasta 50 cartas recientes en `globalThis.__santaCartasStore` para evitar base de datos externa en esta primera versión y mantener el estado durante recargas en desarrollo. Al reiniciar el contenedor o escalar a múltiples instancias en Cloud Run, el historial no se comparte ni persiste.
- **Modo `standalone` en Next.js:** reduce el tamaño final de la imagen Docker copiando únicamente `.next/standalone`, `.next/static` y `public`.
- **Estética editorial moderna sobre fondo nieve y verde pino:** se optó por una paleta de alto contraste (fondo `#FAF7F2`, verde pino `#1B3B2B`, rojo lacre `#9B2226`, dorado `#B8860B` y tinta `#1B241E`) combinada con superficies translúcidas con `backdrop-blur`, sombras suaves en capas, bordes redondeados amplios (`rounded-3xl`), pestañas segmentadas elevadas y micro-interacciones sutiles en botones, inputs y tarjetas.
- **Animación sutil de nieve en el fondo:** implementada exclusivamente con CSS (`transform: translate3d`) y pocos copos translúcidos (`pointer-events-none`, `aria-hidden`), reduciendo la cantidad de copos en móvil y respetando `prefers-reduced-motion` para no afectar la legibilidad ni el rendimiento en celular.
- **Firma manuscrita:** la postal cierra con la firma *"Santa Claus, Polo Norte"* renderizada con la fuente manuscrita `Caveat` directamente en `PostalSanta.tsx` para mantener consistencia visual incluso al conectar un modelo de IA en el futuro.

---

## 8. Pendientes

- **Conectar un modelo de IA para que Santa responda:** reemplazar la implementación actual de `generarRespuesta` en `src/lib/santa.ts` por una llamada a un LLM (por ejemplo, Gemini API / Vertex AI), gestionando credenciales mediante variables de entorno/Secret Manager en Cloud Run y manejo de timeouts o fallback a plantillas.
- **Guardar las cartas de forma permanente:** sustituir el arreglo en memoria de `src/lib/store.ts` por una base de datos persistente (como Cloud Firestore, Cloud SQL o Redis/Memorystore) para conservar el historial entre reinicios y múltiples réplicas de Cloud Run.
- **Moderación y control de abuso:** incorporar rate limiting por IP y filtrado de contenido antes de enviar cartas a un modelo de IA o mostrarlas en el buzón público de cartas recientes.
