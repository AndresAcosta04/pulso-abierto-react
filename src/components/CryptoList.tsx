import CryptoCard from "./CryptoCard";
import type { Crypto } from "../types/crypto";

type CryptoListProps = {
  cryptos: Crypto[];
};

export default function CryptoList({
  cryptos,
}: CryptoListProps) {
  return (
    <section>
      {cryptos.map((crypto) => (
        <CryptoCard
  key={crypto.id}
  id={crypto.id}
  name={crypto.name}
  symbol={crypto.symbol}
  image={crypto.image}
  current_price={crypto.current_price}
  />
      ))}
    </section>
  );
}