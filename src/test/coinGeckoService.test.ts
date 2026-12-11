import { describe, expect, it, vi } from "vitest";
import { getCryptos } from "../services/coinGeckoService";

describe("coinGeckoService", () => {
  it("retorna criptomonedas cuando la respuesta es exitosa", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve({
          ok: true,
          json: () =>
            Promise.resolve([
              {
                id: "bitcoin",
                name: "Bitcoin",
                symbol: "btc",
                image: "btc.png",
                current_price: 50000,
              },
            ]),
        })
      )
    );

    const result = await getCryptos();

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("bitcoin");
  });

  it("lanza error cuando response.ok es false", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve({
          ok: false,
        })
      )
    );

    await expect(getCryptos()).rejects.toThrow(
      "Error al obtener criptomonedas"
    );
  });
});