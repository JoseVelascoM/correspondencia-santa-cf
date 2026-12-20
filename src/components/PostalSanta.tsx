import type { CartaRecord } from "@/lib/santa";

interface PostalSantaProps {
  carta: CartaRecord | null;
  cargando: boolean;
}

function SelloPoloNorte() {
  return (
    <div
      className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-cranberry/70 bg-snow/80 text-cranberry shadow-xs rotate-[-8deg]"
      aria-hidden="true"
    >
      <div className="flex flex-col items-center text-center leading-none">
        <span className="text-[8px] font-bold tracking-[0.18em] uppercase">
          Polo Norte
        </span>
        <span className="my-1 font-serif text-sm font-bold italic text-pine">
          ★ Expreso ★
        </span>
        <span className="text-[8px] font-semibold tracking-[0.14em] uppercase text-ink-muted">
          24 Dic
        </span>
      </div>
    </div>
  );
}

function LacreSvg() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-11 w-11 text-cranberry drop-shadow-xs"
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M32 4c4.5 0 7.5 3.1 11.4 4.2 3.8 1.1 8.1-.1 10.6 2.8 2.5 2.9 1.3 7.2 2.4 11 1.1 3.9 4.6 6.7 4.6 10s-3.5 6.1-4.6 10c-1.1 3.8.1 8.1-2.4 11-2.5 2.9-6.8 1.7-10.6 2.8C39.5 56.9 36.5 60 32 60s-7.5-3.1-11.4-4.2c-3.8-1.1-8.1.1-10.6-2.8-2.5-2.9-1.3-7.2-2.4-11C6.5 38.1 3 35.3 3 32s3.5-6.1 4.6-10c1.1-3.8-.1-8.1 2.4-11 2.5-2.9 6.8-1.7 10.6-2.8C24.5 7.1 27.5 4 32 4Z"
      />
      <circle
        cx="32"
        cy="32"
        r="19"
        fill="none"
        stroke="#FAF7F2"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      <text
        x="32"
        y="37"
        textAnchor="middle"
        fill="#FAF7F2"
        fontSize="16"
        fontWeight="700"
        fontFamily="Georgia, serif"
        fontStyle="italic"
      >
        S
      </text>
    </svg>
  );
}

export function PostalSanta({ carta, cargando }: PostalSantaProps) {
  if (cargando) {
    return (
      <div className="paper-grain card-modern relative overflow-hidden rounded-3xl border border-border-warm/90">
        <div className="airmail-stripe" />
        <div className="flex min-h-[360px] flex-col items-center justify-center px-6 py-12 text-center">
          <div className="animate-float-slow mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-pine/20 bg-pine/5 text-pine">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              className="h-8 w-8"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
              />
            </svg>
          </div>
          <p className="font-serif text-xl font-semibold text-pine">
            Los elfos están entregando tu carta...
          </p>
          <p className="mt-2 max-w-sm text-sm text-ink-muted">
            Sellando el sobre con lacre del Polo Norte y preparando el trineo de
            regreso.
          </p>
          <div className="mt-6 flex items-center gap-2">
            <span className="h-2 w-2 animate-bounce rounded-full bg-cranberry [animation-delay:-0.2s]" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-brass [animation-delay:-0.1s]" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-pine" />
          </div>
        </div>
        <div className="airmail-stripe" />
      </div>
    );
  }

  if (!carta) {
    return (
      <div className="paper-grain card-modern relative overflow-hidden rounded-3xl border border-border-warm/90">
        <div className="airmail-stripe" />
        <div className="flex min-h-[360px] flex-col justify-between p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 border-b border-border-warm/80 pb-5">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-cranberry uppercase">
                Correo Aéreo • Polo Norte
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-pine">
                Postal esperando destinatario
              </h3>
            </div>
            <SelloPoloNorte />
          </div>

          <div className="my-8 space-y-3 text-ink-muted">
            <p className="font-serif text-lg italic text-ink/80">
              “Cada carta enviada con ilusión recibe una respuesta escrita junto
              a la chimenea del taller.”
            </p>
            <p className="text-sm leading-relaxed">
              Completa el formulario de la izquierda con tu nombre, tu ciudad y
              tus deseos para esta Navidad. En segundos recibirás tu postal
              oficial firmada por Santa Claus.
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-border-warm/80 pt-4 text-xs text-ink-muted">
            <span>Oficina Postal de Invierno</span>
            <LacreSvg />
          </div>
        </div>
        <div className="airmail-stripe" />
      </div>
    );
  }

  const fechaFormateada = new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(carta.createdAt));

  return (
    <article className="paper-grain card-modern relative overflow-hidden rounded-3xl border border-border-warm/90 transition-all">
      <div className="airmail-stripe" />
      <div className="p-6 sm:p-8">
        <header className="flex flex-wrap items-start justify-between gap-4 border-b border-border-warm pb-5">
          <div className="space-y-1.5">
            <p className="text-xs font-bold tracking-[0.2em] text-cranberry uppercase">
              Correo Aéreo • Polo Norte
            </p>
            <h3 className="font-serif text-2xl font-bold text-pine">
              Para {carta.nombre}
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              <p className="inline-flex items-center gap-1.5 rounded-full bg-snow-tint px-3 py-1 text-xs font-medium text-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-pine" />
                Destino: {carta.ciudad}
              </p>
              {carta.estilo && (
                <p className="inline-flex items-center gap-1.5 rounded-full border border-cranberry/25 bg-cranberry/5 px-3 py-1 text-xs font-semibold text-cranberry">
                  Estilo: {carta.estilo}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <SelloPoloNorte />
          </div>
        </header>

        {carta.carta && (
          <div className="mt-6 rounded-xl border border-border-warm/70 bg-snow/70 px-4 py-3 text-xs text-ink-muted">
            <span className="font-semibold text-pine">Tu carta enviada:</span>{" "}
            “{carta.carta}”
          </div>
        )}

        <div className="mt-6 font-serif text-[16.5px] leading-[1.75] whitespace-pre-line text-ink">
          {carta.respuesta}
        </div>

        <div className="mt-5 flex flex-col items-start">
          <p className="font-handwriting text-3xl font-bold tracking-wide text-pine -rotate-1 sm:text-4xl">
            Santa Claus, Polo Norte
          </p>
        </div>

        <footer className="mt-8 flex items-center justify-between gap-4 border-t border-border-warm pt-4">
          <div className="text-xs text-ink-muted">
            <p className="font-semibold text-pine">
              Registro Postal #{carta.id.slice(0, 8).toUpperCase()}
            </p>
            <p>Sellado el {fechaFormateada}</p>
          </div>
          <LacreSvg />
        </footer>
      </div>
      <div className="airmail-stripe" />
    </article>
  );
}
