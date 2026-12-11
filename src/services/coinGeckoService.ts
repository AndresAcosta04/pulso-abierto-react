import type { Crypto } from "../types/crypto";

export async function getCryptos(): Promise<Crypto[]> {
  const response = await fetch(
    "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd"
  );

  if (!response.ok) {
    throw new Error("Error al obtener criptomonedas");
  }

  const data: Crypto[] = await response.json();

  return data.slice(0, 3);
}