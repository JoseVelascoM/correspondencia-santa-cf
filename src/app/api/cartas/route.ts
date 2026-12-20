import { Timestamp } from "@google-cloud/firestore";
import { NextResponse } from "next/server";
import { getFirestore } from "@/lib/firestore";
import { normalizarEstiloSanta, type EstiloSanta } from "@/lib/santa";

export interface CartaResumen {
  id: string;
  nombre: string;
  ciudad: string;
  estilo?: EstiloSanta;
  respuesta: string;
  createdAt: string;
}

function normalizarFecha(valor: unknown): string {
  if (valor instanceof Timestamp) {
    return valor.toDate().toISOString();
  }
  if (
    valor &&
    typeof valor === "object" &&
    "toDate" in valor &&
    typeof (valor as { toDate: unknown }).toDate === "function"
  ) {
    return (valor as { toDate: () => Date }).toDate().toISOString();
  }
  if (typeof valor === "string") {
    return valor;
  }
  return new Date().toISOString();
}

export async function GET() {
  try {
    const snapshot = await getFirestore()
      .collection("cartas")
      .orderBy("createdAt", "desc")
      .limit(20)
      .get();

    const cartas: CartaResumen[] = snapshot.docs.map((doc) => {
      const data = doc.data();
      const estilo = normalizarEstiloSanta(data.estilo);
      return {
        id: doc.id,
        nombre: typeof data.nombre === "string" ? data.nombre : "",
        ciudad: typeof data.ciudad === "string" ? data.ciudad : "",
        ...(estilo ? { estilo } : {}),
        respuesta: typeof data.respuesta === "string" ? data.respuesta : "",
        createdAt: normalizarFecha(data.createdAt),
      };
    });

    return NextResponse.json(
      { cartas },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (err) {
    console.error("Error al consultar cartas en Firestore:", err);
    return NextResponse.json(
      { error: "No se pudieron cargar las cartas recientes." },
      { status: 500 }
    );
  }
}
