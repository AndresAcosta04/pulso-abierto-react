import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { getCryptos } from "../services/coinGeckoService";
import type { Crypto } from "../types/crypto";
import { useFavoritesStore } from "../store/favoritesStore";

export default function DetailPage() {
  const { id } = useParams();

  const [crypto, setCrypto] =
    useState<Crypto | null>(null);

  const [loading, setLoading] =
    useState(true);

  const isFavorite = useFavoritesStore(
    (state) => state.favorites.includes(id ?? "")
  );

  const toggleFavorite = useFavoritesStore(
    (state) => state.toggleFavorite
  );

  useEffect(() => {
    async function loadCrypto() {
      try {
        const cryptos = await getCryptos();

        const foundCrypto =
          cryptos.find(
            (crypto) => crypto.id === id
          );

        setCrypto(foundCrypto ?? null);
      } finally {
        setLoading(false);
      }
    }

    loadCrypto();
  }, [id]);

  if (loading) {
    return (
      <main>
        <p>Cargando detalle...</p>
      </main>
    );
  }

  if (!crypto) {
    return (
      <main>
        <h1>
          Criptomoneda no encontrada
        </h1>

        <p>
          El recurso solicitado no existe.
        </p>

        <Link to="/">
          Volver al inicio
        </Link>
      </main>
    );
  }

  return (
    <main>
      <h1>{crypto.name}</h1>

      <img
        src={crypto.image}
        alt={`Logo de ${crypto.name}`}
        width={100}
      />

      <p>
        <strong>Símbolo:</strong>{" "}
        {crypto.symbol.toUpperCase()}
      </p>

      <p>
        <strong>Precio:</strong> USD{" "}
        {crypto.current_price}
      </p>

      <button
        onClick={() => {
          if (id) {
            toggleFavorite(id);
          }
        }}
      >
        {isFavorite
          ? "★ Favorito"
          : "☆ Favorito"}
      </button>

      <br />
      <br />

      <Link to="/">
        Volver al inicio
      </Link>
    </main>
  );
}