type SearchFormProps = {
  search: string;
  sortOption: string;
  onSearchChange: (value: string) => void;
  onSortChange: (value: string) => void;
};

export default function SearchForm({
  search,
  sortOption,
  onSearchChange,
  onSortChange,
}: SearchFormProps) {
  return (
    <form>
      <div>
        <label htmlFor="search">
          Buscar criptomoneda
        </label>

        <input
          id="search"
          type="text"
          value={search}
          onChange={(e) =>
            onSearchChange(e.target.value)
          }
          placeholder="Ej: Bitcoin"
        />
      </div>

      <div>
        <label htmlFor="sort">
          Ordenar por
        </label>

        <select
          id="sort"
          value={sortOption}
          onChange={(e) =>
            onSortChange(e.target.value)
          }
        >
          <option value="name">
            Nombre
          </option>

          <option value="price-asc">
            Precio ascendente
          </option>

          <option value="price-desc">
            Precio descendente
          </option>
        </select>
      </div>
    </form>
  );
}