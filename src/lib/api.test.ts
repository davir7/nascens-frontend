import { afterEach, describe, expect, it, vi } from "vitest";
import { ApiError, triage } from "./api";

afterEach(() => vi.unstubAllGlobals());

describe("triagem: respostas inseguras da API", () => {
  it("não exibe mensagem interna do backend em um erro 503", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 503,
        json: async () => ({ message: "SEGREDO_DO_SERVIDOR" }),
      }),
    );

    const error = await triage("Mensagem fictícia", "Crateús", "CE").catch(
      (caught: unknown) => caught,
    );
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ kind: "http", status: 503 });
    expect((error as ApiError).message).not.toContain("SEGREDO_DO_SERVIDOR");
  });

  it("rejeita uma resposta 200 sem avaliação de urgência", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ needs: ["EMOCIONAL"], services: [] }),
      }),
    );

    await expect(
      triage("Mensagem fictícia", "Crateús", "CE"),
    ).rejects.toMatchObject({
      kind: "invalid",
    });
  });

  it("aceita resposta de urgência com estrutura válida", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          needs: ["EMOCIONAL"],
          services: [],
          urgency: {
            detected: true,
            types: ["SELF_HARM"],
            actions: ["Ligue 192."],
          },
          evidence: [],
          clarificationNeeded: false,
          clarifyingQuestion: "",
          needsWithServices: [],
          needsWithoutServices: [],
        }),
      }),
    );

    const response = await triage("Relato fictício", "Crateús", "CE");
    expect(response.urgency.detected).toBe(true);
  });

  it("identifica falha de conexão sem marcar a situação como segura", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));

    await expect(
      triage("Mensagem fictícia", "Crateús", "CE"),
    ).rejects.toMatchObject({
      kind: "network",
    });
  });
});
