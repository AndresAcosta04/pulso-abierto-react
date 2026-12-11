import { Link } from "react-router-dom";
import { useFavoritesStore } from "../store/favoritesStore";

type CryptoCardProps = {
  id: string;
  name: string;
  symbol: string;
  image: string;
  current_price: number;
};

export default function CryptoCard({
  id,
  name,
  symbol,
  image,
  current_price,
}: CryptoCardProps) {
  const isFavorite = useFavoritesStore(
    (state) => state.favorites.includes(id)
  );

  const toggleFavorite = useFavoritesStore(
    (state) => state.toggleFavorite
  );

  return (
    <article>
      <img
        src={image}
        alt={`Logo de ${name}`}
        width={64}
        height={64}
      />

      <h3>{name}</h3>

      <p>
        <strong>Símbolo:</strong>{" "}
        {symbol.toUpperCase()}
      </p>

      <p>
        <strong>Precio:</strong> USD{" "}
        {current_price}
      </p>

      <button
        onClick={() => toggleFavorite(id)}
      >
        {isFavorite ? "★ Favorito" : "☆ Favorito"}
      </button>

      <p>
        <Link to={`/crypto/${id}`}>
          Ver detalle
        </Link>
      </p>
    </article>
  );
}