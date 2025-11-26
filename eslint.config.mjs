import js from "@eslint/js";
import globals from "globals";
import pluginReact from "eslint-plugin-react";
import { defineConfig } from "eslint/config";
import pluginUnusedImports from "eslint-plugin-unused-imports";

export default defineConfig([
  { 
    files: ["**/*.{js,mjs,cjs,jsx}"], plugins: { js }, extends: ["js/recommended"],
    plugins: {
        js,
        "unused-imports": pluginUnusedImports,
        react: pluginReact,
      },
      rules: {
        // Disable default unused-vars
        "no-unused-vars": "off",
        // Only warn on unused imports
        "unused-imports/no-unused-imports": "warn",
      },
},
  { files: ["**/*.{js,mjs,cjs,jsx}"], languageOptions: { globals: globals.browser } },
  
  pluginReact.configs.flat.recommended,
]);
