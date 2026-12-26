import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

const semMocks = "Testes E2E não usam mocks (veja o AGENTS.md)";

const eslintConfig = defineConfig([
  ...nextVitals,
  {
    files: ["**/*.{js,mjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  {
    files: ["tests/**"],
    extends: [vitest.configs.recommended],
    rules: {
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
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
