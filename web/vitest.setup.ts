import "@testing-library/jest-dom/vitest";
import { afterAll, afterEach, beforeAll } from "vitest";
import { cleanup } from "@testing-library/react";
import { serveur } from "./mocks/serveur";

beforeAll(() => serveur.listen({ onUnhandledFrame: "error" }));
afterEach(() => {
  cleanup();
  serveur.resetHandlers();
});
afterAll(() => serveur.close());