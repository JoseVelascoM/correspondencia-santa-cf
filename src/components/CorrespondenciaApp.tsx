"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  ESTILOS_SANTA,
  MAX_CARTA_LENGTH,
  type CartaRecord,
  type EstiloSanta,
} from "@/lib/santa";
import { CartasRecientes } from "./CartasRecientes";
import { NieveFondo } from "./NieveFondo";
import { PostalSanta } from "./PostalSanta";

type TabBuzon = "postal" | "recientes";

const SUGERENCIAS_RAPIDAS = [
  "Este año me esforcé mucho y deseo salud y alegría para toda mi familia.",
  "Me gustaría pedir un regalo sorpresa para compartir en Nochebuena.",
  "Gracias por la magia de la Navidad; espero que Rodolfo y los elfos estén listos.",
  "Quiero desear paz, abrazos cálidos y momentos inolvidables en mi ciudad.",
];

export function CorrespondenciaApp() {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [estilo, setEstilo] = useState<EstiloSanta>("Familiar");
  const [carta, setCarta] = useState("");

  const [tabActiva, setTabActiva] = useState<TabBuzon>("postal");
  const [enviando, setEnviando] = useState(false);
  const [cargandoLista, setCargandoLista] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [postalActual, setPostalActual] = useState<CartaRecord | null>(null);
  const [cartasRecientes, setCartasRecientes] = useState<CartaRecord[]>([]);

  const cargarCartasRecientes = useCallback(async () => {
    setCargandoLista(true);
    try {
      const res = await fetch("/api/cartas", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { cartas?: CartaRecord[] };
      if (Array.isArray(data.cartas)) {
        setCartasRecientes(data.cartas);
      }
    } catch {
      // Si falla la carga inicial silenciosa, no bloqueamos el formulario.
    } finally {
      setCargandoLista(false);
    }
  }, []);

  useEffect(() => {
    let cancelado = false;
    fetch("/api/cartas", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { cartas?: CartaRecord[] } | null) => {
        if (!cancelado && data && Array.isArray(data.cartas)) {
          setCartasRecientes(data.cartas);
        }
      })
      .catch(() => {
        // Si falla la carga inicial silenciosa, no bloqueamos el formulario.
      })
      .finally(() => {
        if (!cancelado) {
          setCargandoLista(false);
        }
      });

    return () => {
      cancelado = true;
    };
  }, []);

  function aplicarSugerencia(texto: string) {
    setError(null);
    setCarta((prev) => {
      const base = prev.trim();
      if (!base) {
        return texto.slice(0, MAX_CARTA_LENGTH);
      }
      const combinado = `${base} ${texto}`;
      if (combinado.length <= MAX_CARTA_LENGTH) {
        return combinado;
      }
      return texto.slice(0, MAX_CARTA_LENGTH);
    });
  }

  async function manejarEnvio(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const nombreLimpio = nombre.trim();
    const ciudadLimpia = ciudad.trim();
    const cartaLimpia = carta.trim();

    if (!nombreLimpio || !ciudadLimpia || !cartaLimpia) {
      setError(
        "Por favor completa tu nombre, tu ciudad y tu carta antes de enviarla al Polo Norte."
      );
      return;
    }

    if (cartaLimpia.length > MAX_CARTA_LENGTH) {
      setError(
        `Tu carta supera el límite de ${MAX_CARTA_LENGTH} caracteres.`
      );
      return;
    }

    setEnviando(true);
    setTabActiva("postal");

    try {
      const res = await fetch("/api/carta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombreLimpio,
          ciudad: ciudadLimpia,
          estilo,
          carta: cartaLimpia,
        }),
      });

      const data = (await res.json()) as {
        carta?: CartaRecord;
        respuesta?: string;
        error?: string;
      };

      const respuestaTexto = data.respuesta ?? data.carta?.respuesta;

      if (!res.ok || !respuestaTexto) {
        setError(
          data.error ?? "No pudimos entregar tu carta. Intenta nuevamente."
        );
        return;
      }

      const registroMostrado: CartaRecord = data.carta ?? {
        id: crypto.randomUUID(),
        nombre: nombreLimpio,
        ciudad: ciudadLimpia,
        estilo,
        carta: cartaLimpia,
        respuesta: respuestaTexto,
        createdAt: new Date().toISOString(),
      };

      setPostalActual(registroMostrado);
      setCartasRecientes((prev) => [registroMostrado, ...prev]);
      setCarta("");
    } catch {
      setError(
        "Ocurrió un problema de conexión con el Polo Norte. Intenta de nuevo."
      );
    } finally {
      setEnviando(false);
    }
  }

  const caracteresUsados = carta.length;
  const cercaDelLimite = caracteresUsados >= MAX_CARTA_LENGTH - 50;

  return (
    <>
      <NieveFondo />
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Cabecera editorial */}
        <header className="mb-8 border-b border-border-warm pb-6 sm:mb-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-pine/15 bg-snow-card/80 px-3.5 py-1 text-xs font-bold tracking-[0.16em] text-pine uppercase shadow-xs backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-cranberry" />
                Correo Real del Polo Norte
              </p>
              <h1 className="mt-3.5 font-serif text-3xl font-bold tracking-tight text-pine sm:text-4xl lg:text-5xl">
                La Correspondencia de Santa
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
                Redacta tu carta desde cualquier ciudad y recíbela de vuelta en
                formato de postal aérea sellada por Santa y su equipo de elfos.
              </p>
            </div>

            <div className="hidden rounded-2xl border border-border-warm/90 bg-snow-card/85 px-4 py-3 text-right shadow-xs backdrop-blur-sm sm:block">
              <p className="text-[11px] font-bold tracking-[0.16em] text-cranberry uppercase">
                Servicio Expreso
              </p>
              <p className="font-serif text-base font-semibold text-pine">
                Edición de Invierno
              </p>
            </div>
          </div>
        </header>

        {/* Diseño en dos paneles */}
        <main className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Panel izquierdo: Formulario */}
          <section
            aria-labelledby="titulo-formulario"
            className="paper-grain card-modern rounded-3xl border border-border-warm/90 p-6 sm:p-7 lg:col-span-5"
          >
            <div className="mb-6">
              <h2
                id="titulo-formulario"
                className="font-serif text-2xl font-bold text-pine"
              >
                Escribe tu carta
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                Cuéntale a Santa quién eres y qué deseas para estas fiestas.
              </p>
            </div>

            <form onSubmit={manejarEnvio} className="space-y-5" noValidate>
              <div>
                <label
                  htmlFor="nombre"
                  className="mb-1.5 block text-sm font-semibold text-ink"
                >
                  Tu nombre
                </label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  required
                  maxLength={80}
                  value={nombre}
                  onChange={(e) => {
                    setNombre(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Ej. Sofía Martínez"
                  className="w-full rounded-xl border border-border-warm bg-snow/80 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 transition duration-200 focus:border-pine focus:bg-snow-card focus:outline-none focus:ring-4 focus:ring-pine/10"
                />
              </div>

              <div>
                <label
                  htmlFor="ciudad"
                  className="mb-1.5 block text-sm font-semibold text-ink"
                >
                  Tu ciudad
                </label>
                <input
                  id="ciudad"
                  name="ciudad"
                  type="text"
                  required
                  maxLength={80}
                  value={ciudad}
                  onChange={(e) => {
                    setCiudad(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Ej. Ciudad de México, Madrid, Bogotá..."
                  className="w-full rounded-xl border border-border-warm bg-snow/80 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 transition duration-200 focus:border-pine focus:bg-snow-card focus:outline-none focus:ring-4 focus:ring-pine/10"
                />
              </div>

              <div>
                <label
                  htmlFor="estilo"
                  className="mb-1.5 block text-sm font-semibold text-ink"
                >
                  Estilo
                </label>
                <select
                  id="estilo"
                  name="estilo"
                  value={estilo}
                  onChange={(e) => {
                    setEstilo(e.target.value as EstiloSanta);
                    if (error) setError(null);
                  }}
                  className="w-full rounded-xl border border-border-warm bg-snow/80 px-4 py-2.5 text-sm text-ink transition duration-200 focus:border-pine focus:bg-snow-card focus:outline-none focus:ring-4 focus:ring-pine/10"
                >
                  {ESTILOS_SANTA.map((opcion) => (
                    <option key={opcion} value={opcion}>
                      {opcion}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label
                    htmlFor="carta"
                    className="block text-sm font-semibold text-ink"
                  >
                    Tu carta para Santa
                  </label>
                  <span
                    className={`text-xs font-medium tabular-nums ${cercaDelLimite ? "text-cranberry" : "text-ink-muted"
                      }`}
                  >
                    {caracteresUsados}/{MAX_CARTA_LENGTH}
                  </span>
                </div>
                <textarea
                  id="carta"
                  name="carta"
                  required
                  rows={5}
                  maxLength={MAX_CARTA_LENGTH}
                  value={carta}
                  onChange={(e) => {
                    setCarta(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Querido Santa, este año quiero agradecer por..."
                  className="w-full resize-y rounded-xl border border-border-warm bg-snow/80 px-4 py-3 text-sm leading-relaxed text-ink placeholder:text-ink-muted/60 transition duration-200 focus:border-pine focus:bg-snow-card focus:outline-none focus:ring-4 focus:ring-pine/10"
                />
              </div>

              {/* Chips de sugerencias rápidas */}
              <div>
                <p className="mb-2 text-xs font-semibold tracking-wide text-ink-muted uppercase">
                  Sugerencias rápidas
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUGERENCIAS_RAPIDAS.map((sugerencia, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => aplicarSugerencia(sugerencia)}
                      className="rounded-full border border-border-warm bg-snow/85 px-3 py-1.5 text-left text-xs font-medium text-pine transition duration-200 hover:-translate-y-0.5 hover:border-pine/40 hover:bg-snow-tint active:translate-y-0"
                    >
                      + {sugerencia.slice(0, 42)}...
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-cranberry/30 bg-cranberry/10 px-4 py-3 text-sm font-medium text-cranberry"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={enviando}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-cranberry to-cranberry-dark px-5 py-3.5 text-sm font-bold text-snow shadow-[0_6px_18px_-4px_rgba(155,34,38,0.45)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_22px_-4px_rgba(155,34,38,0.5)] focus:outline-none focus:ring-4 focus:ring-cranberry/25 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {enviando ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-snow/40 border-t-snow" />
                    Enviando al Polo Norte...
                  </>
                ) : (
                  "Enviar carta al Polo Norte"
                )}
              </button>
            </form>
          </section>

          {/* Panel derecho: Buzón postal navideño */}
          <section
            aria-labelledby="titulo-buzon"
            className="space-y-4 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2
                id="titulo-buzon"
                className="font-serif text-xl font-bold text-pine"
              >
                Buzón Postal Navideño
              </h2>

              <div
                role="tablist"
                aria-label="Vistas del buzón postal"
                className="inline-flex rounded-2xl border border-border-warm/90 bg-snow-tint/85 p-1 backdrop-blur-sm"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={tabActiva === "postal"}
                  onClick={() => setTabActiva("postal")}
                  className={`rounded-xl px-4 py-1.5 text-xs font-bold transition duration-200 sm:text-sm ${tabActiva === "postal"
                    ? "bg-snow-card text-pine shadow-xs ring-1 ring-pine/10"
                    : "text-ink-muted hover:text-ink"
                    }`}
                >
                  Postal de Santa
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tabActiva === "recientes"}
                  onClick={() => {
                    setTabActiva("recientes");
                    void cargarCartasRecientes();
                  }}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-1.5 text-xs font-bold transition duration-200 sm:text-sm ${tabActiva === "recientes"
                    ? "bg-snow-card text-pine shadow-xs ring-1 ring-pine/10"
                    : "text-ink-muted hover:text-ink"
                    }`}
                >
                  Cartas recientes
                  <span className="rounded-full bg-pine/10 px-2 py-0.5 text-[11px] font-bold text-pine tabular-nums">
                    {cartasRecientes.length}
                  </span>
                </button>
              </div>
            </div>

            {tabActiva === "postal" ? (
              <PostalSanta carta={postalActual} cargando={enviando} />
            ) : (
              <CartasRecientes
                cartas={cartasRecientes}
                cargandoLista={cargandoLista}
                cartaActivaId={postalActual?.id ?? null}
                onSeleccionar={(seleccionada) => {
                  setPostalActual(seleccionada);
                  setTabActiva("postal");
                }}
                onRecargar={() => void cargarCartasRecientes()}
              />
            )}
          </section>
        </main>
      </div>

      <footer className="relative z-10 mt-auto border-t border-border-warm/70 bg-snow-tint/55 py-6 backdrop-blur-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-center gap-4 px-4 sm:px-6 lg:px-8">
          <span
            aria-hidden="true"
            className="h-px max-w-24 flex-1 border-t border-dashed border-pine/25"
          />
          <p className="text-xs font-medium tracking-wide text-ink-muted">
            Made with love by @JoseVelascoM
          </p>
          <span
            aria-hidden="true"
            className="h-px max-w-24 flex-1 border-t border-dashed border-pine/25"
          />
        </div>
      </footer>
    </>
  );
}
