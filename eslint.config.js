const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");
const eslintPluginPrettierRecommended = require("eslint-plugin-prettier/recommended");

module.exports = defineConfig([
  eslintPluginPrettierRecommended,
  expoConfig,
  {
    ignores: [
      "dist/*",
      ".expo/**",
      "**/.expo/**",
      "node_modules",
      "expo-env.d.ts",
    ],
  },

  // Enforce usage of core hook wrapper for:
  // - TanStack Query
  // - react-i18next
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "@tanstack/react-query",
              message: "Import from '@/core' instead.",
            },
            {
              name: "react-i18next",
              message: "Import from '@/core' instead.",
            },
          ],
        },
      ],
    },
  },

  // Allow imports inside core
  // Disallow features imports inside core
  {
    files: ["core/**/*.{js,jsx,ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/features/**", "../features/**", "../../features/**"],
              message:
                "Imports from features are not allowed inside core. Move shared code into core or a shared package.",
            },
          ],
        },
      ],
    },
  },
]);
