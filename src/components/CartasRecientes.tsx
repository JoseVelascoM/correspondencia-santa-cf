import type { CartaRecord } from "@/lib/santa";

interface CartasRecientesProps {
  cartas: CartaRecord[];
  cargandoLista: boolean;
  cartaActivaId: string | null;
  onSeleccionar: (carta: CartaRecord) => void;
  onRecargar: () => void;
}

export function CartasRecientes({
  cartas,
  cargandoLista,
  cartaActivaId,
  onSeleccionar,
  onRecargar,
}: CartasRecientesProps) {
  return (
    <div className="paper-grain card-modern rounded-3xl border border-border-warm/90 p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3 border-b border-border-warm pb-4">
        <div>
          <h3 className="font-serif text-xl font-bold text-pine">
            Cartas recientes del buzón
          </h3>
          <p className="text-xs text-ink-muted">
            Selecciona cualquier carta para volver a abrir la postal de Santa.
          </p>
        </div>
        <button
          type="button"
          onClick={onRecargar}
          disabled={cargandoLista}
          className="shrink-0 rounded-lg border border-border-warm bg-snow px-3 py-1.5 text-xs font-semibold text-pine transition hover:border-pine/40 hover:bg-snow-tint disabled:opacity-50"
        >
          {cargandoLista ? "Actualizando..." : "Actualizar"}
        </button>
      </div>

      {cargandoLista && cartas.length === 0 ? (
        <div className="py-12 text-center text-sm text-ink-muted">
          Revisando el buzón del Polo Norte...
        </div>
      ) : cartas.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border-warm bg-snow/60 px-6 py-12 text-center">
          <p className="font-serif text-lg font-semibold text-pine">
            El buzón aún está esperando la primera carta
          </p>
          <p className="mt-1 text-sm text-ink-muted">
            Envía una carta desde el panel izquierdo para inaugurar la
            correspondencia de hoy.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {cartas.map((item) => {
            const esActiva = item.id === cartaActivaId;
            const hora = new Intl.DateTimeFormat("es-ES", {
              day: "numeric",
              month: "short",
              hour: "2-digit",
              minute: "2-digit",
            }).format(new Date(item.createdAt));

            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onSeleccionar(item)}
                  className={`w-full rounded-2xl border p-4 text-left transition duration-200 ${
                    esActiva
                      ? "border-cranberry/70 bg-cranberry/[0.04] shadow-xs ring-1 ring-cranberry/15"
                      : "border-border-warm bg-snow/80 hover:-translate-y-0.5 hover:border-pine/35 hover:bg-snow-card hover:shadow-xs"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-serif text-base font-bold text-pine">
                        {item.nombre}
                      </span>
                      <span className="rounded-full bg-snow-tint px-2.5 py-0.5 text-xs font-medium text-ink-muted">
                        {item.ciudad}
                      </span>
                      {item.estilo && (
                        <span className="rounded-full border border-cranberry/25 bg-cranberry/5 px-2.5 py-0.5 text-xs font-semibold text-cranberry">
                          {item.estilo}
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-ink-muted">{hora}</span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/85">
                    {item.carta ?? item.respuesta}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-cranberry">
                    Ver postal de Santa →
                  </p>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
