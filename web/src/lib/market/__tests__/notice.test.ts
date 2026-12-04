/**
 * O aviso que substituiu o site aponta para o mercado oficial, e é a única coisa que ele
 * faz. O endereço mora em `url.ts`, então o aviso é conferido contra ele e não contra uma
 * string escrita duas vezes: se o site oficial mudar de caminho, o que já existe é um lugar
 * só para corrigir, e este teste é o que lembra do segundo.
 *
 * Mora na suíte do `web/` e não na da raiz porque é aqui que se pode importar o TypeScript
 * que define o endereço; `site/` não tem suíte própria, e não vale uma por um arquivo.
 */

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

import { MARKET_ORIGIN, TRADING_PATH } from "../url.js";

const NOTICE = readFileSync(
  resolve(import.meta.dirname, "..", "..", "..", "..", "..", "site", "index.html"),
  "utf8",
);

describe("a página de aviso", () => {
  it("leva para a busca de lojas do site oficial", () => {
    expect(NOTICE).toContain(`href="${MARKET_ORIGIN}${TRADING_PATH}"`);
  });

  it("não aponta mais para o mercado que saiu do ar", () => {
    expect(NOTICE).not.toContain("mercado.latam-tools.com.br/");
  });

  it("não busca nada fora da própria pasta para se desenhar", () => {
    expect(NOTICE).toContain('rel="icon" href="favicon.png"');
    expect(NOTICE).not.toContain("assets.latam-tools.com.br");
    expect(NOTICE).not.toMatch(/<script|rel="stylesheet"/);
  });
});
