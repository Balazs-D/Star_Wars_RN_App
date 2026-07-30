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
