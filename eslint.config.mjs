import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

const semMocks = "Não use mocks: teste o servidor e o banco de verdade.";

const eslintConfig = defineConfig([
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  {
    files: ["tests/**"],
    extends: [vitest.configs.recommended],
    rules: {
      // Os testes acessam o servidor e o banco de verdade (veja o AGENTS.md).
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: semMocks,
          doMock: semMocks,
          importMock: semMocks,
          mockObject: semMocks,
          fn: semMocks,
          spyOn: semMocks,
          stubGlobal: semMocks,
        },
      ],
    },
  },
  prettier,
  // Sobrescreve os ignores padrão do eslint-config-next.
  globalIgnores([
    // Ignores padrão do eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
