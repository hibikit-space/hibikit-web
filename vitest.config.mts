import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    // Вчить Vitest розуміти аліас "@/..." з tsconfig.json (вбудовано у Vite 8, плагін не потрібен).
    tsconfigPaths: true,
  },
  test: {
    // Тести лежать поруч з кодом: validate.ts → validate.test.ts.
    include: ["src/**/*.test.ts", "scripts/**/*.test.ts"],
  },
});
