import { describe, expect, it } from "vitest";
import { useFavoritesStore } from "../store/favoritesStore";

describe("favoritesStore", () => {
  it("agrega favorito", () => {
    useFavoritesStore.setState({
      favorites: [],
    });

    useFavoritesStore
      .getState()
      .toggleFavorite("bitcoin");

    expect(
      useFavoritesStore.getState().favorites
    ).toContain("bitcoin");
  });

  it("elimina favorito", () => {
    useFavoritesStore.setState({
      favorites: ["bitcoin"],
    });

    useFavoritesStore
      .getState()
      .toggleFavorite("bitcoin");

    expect(
      useFavoritesStore.getState().favorites
    ).not.toContain("bitcoin");
  });
});