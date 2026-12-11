import { useEffect, useState } from "react";
import SearchForm from "../components/SearchForm";
import CryptoList from "../components/CryptoList";
import { getCryptos } from "../services/coinGeckoService";
import type { Crypto } from "../types/crypto";
import { searchSchema } from "../validation/searchSchema";

export default function HomePage() {
  const [cryptos, setCryptos] = useState<Crypto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [search, setSearch] = useState("");
  const [sortOption, setSortOption] = useState("name");

  const [searchError, setSearchError] = useState("");

  async function loadCryptos() {
    try {
      setLoading(true);
      setError(false);

      const data = await getCryptos();

      setCryptos(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCryptos();
  }, []);

  useEffect(() => {
    const validation = searchSchema.safeParse({
      search,
      sortOption,
    });

    if (!validation.success) {
      const searchIssue = validation.error.issues.find(
        (issue) => issue.path[0] === "search"
      );

      setSearchError(searchIssue?.message ?? "");
    } else {
      setSearchError("");
    }
  }, [search, sortOption]);

  const filteredCryptos = cryptos
    .filter((crypto) =>
      crypto.name
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortOption === "price-asc") {
        return a.current_price - b.current_price;
      }

      if (sortOption === "price-desc") {
        return b.current_price - a.current_price;
      }

      return a.name.localeCompare(b.name);
    });

  return (
    <main>
      <h1>Pulso Abierto</h1>

      <p>Consulta de criptomonedas.</p>

      <SearchForm
        search={search}
        sortOption={sortOption}
        onSearchChange={setSearch}
        onSortChange={setSortOption}
      />

      {searchError && <p>{searchError}</p>}

      {loading && (
        <p>Cargando criptomonedas...</p>
      )}

      {error && (
        <>
          <p>
            Ocurrió un error al obtener los datos.
          </p>

          <button onClick={loadCryptos}>
            Reintentar
          </button>
        </>
      )}

      {!loading &&
        !error &&
        filteredCryptos.length === 0 && (
          <p>
            No se encontraron criptomonedas
            que coincidan con la búsqueda.
          </p>
        )}

      {!loading &&
        !error &&
        filteredCryptos.length > 0 && (
          <CryptoList
            cryptos={filteredCryptos}
          />
        )}
    </main>
  );
}
