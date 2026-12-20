import { Firestore } from "@google-cloud/firestore";

const globalForFirestore = globalThis as typeof globalThis & {
  __santaFirestore?: Firestore;
};

/**
 * Devuelve una instancia singleton de Firestore autenticada con
 * Application Default Credentials (ADC), exclusiva para el servidor.
 */
export function getFirestore(): Firestore {
  if (!globalForFirestore.__santaFirestore) {
    globalForFirestore.__santaFirestore = new Firestore({
      projectId: "gdp-event-fe4che",
    });
  }
  return globalForFirestore.__santaFirestore;
}
