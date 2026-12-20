import type { CartaRecord } from "./santa";

const MAX_CARTAS_EN_MEMORIA = 50;

const globalForStore = globalThis as typeof globalThis & {
  __santaCartasStore?: CartaRecord[];
};

function getStore(): CartaRecord[] {
  if (!globalForStore.__santaCartasStore) {
    globalForStore.__santaCartasStore = [];
  }
  return globalForStore.__santaCartasStore;
}

export function guardarCarta(record: CartaRecord): CartaRecord {
  const store = getStore();
  store.unshift(record);
  if (store.length > MAX_CARTAS_EN_MEMORIA) {
    store.length = MAX_CARTAS_EN_MEMORIA;
  }
  return record;
}

export function listarCartas(): CartaRecord[] {
  return [...getStore()];
}
