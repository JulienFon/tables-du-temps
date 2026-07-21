// eslint.config.js
import js from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import vue from "eslint-plugin-vue";
import globals from "globals";
import tseslint from "typescript-eslint";
import vueParser from "vue-eslint-parser";

export default tseslint.config(
  {
    ignores: [ "dist", "node_modules" ],
  },

  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...vue.configs["flat/recommended"],

  {
    files: [ "**/*.vue" ],
    languageOptions: {
      globals: {
        ...globals.browser,
      },
      parser: vueParser,
      parserOptions: {
        parser: tseslint.parser,
        sourceType: "module",
        ecmaVersion: "latest",
      },
    },
  },
  {
    plugins: {
      "simple-import-sort": simpleImportSort,
      "@stylistic": stylistic,
    },

    rules: {
      // --- Import order ---
      "simple-import-sort/imports": "error",
      "simple-import-sort/exports": "error",

      // --- Stylistic / formatting ---
      "@stylistic/max-statements-per-line": [ "error", { max: 1 } ],
      "@stylistic/space-before-blocks": [ "error", "always" ],
      "@stylistic/keyword-spacing": [ "error", { before: true, after: true } ],
      "@stylistic/space-infix-ops": [ "error", { int32Hint: false } ],
      "@stylistic/arrow-parens": [ "error", "always" ],
      "@stylistic/brace-style": [ "error", "1tbs", { allowSingleLine: true } ],
      "@stylistic/comma-dangle": [ "error", "always-multiline" ],
      "@stylistic/indent": [ "error", 2 ],
      "@stylistic/no-multi-spaces": "error",
      "@stylistic/no-multiple-empty-lines": [ "error", { max: 1 } ],
      "@stylistic/object-curly-spacing": [ "error", "always" ],
      "@stylistic/quotes": [ "error", "double", { avoidEscape: true } ],
      "@stylistic/semi": [ "error", "always" ],
      "@stylistic/array-bracket-spacing": [ "error", "always" ],
      "@stylistic/space-before-function-paren": [
        "error",
        {
          anonymous: "always",
          named: "never",
          asyncArrow: "always",
          catch: "always",
        },
      ],
      // "@stylistic/max-len": [ "warn", { code: 100, ignoreUrls: true, ignoreStrings: true } ], // fck it
      "@stylistic/eol-last": [ "error", "always" ] ,
      "@stylistic/no-trailing-spaces": "error",
      "@stylistic/key-spacing": [ "error", { beforeColon: false, afterColon: true } ],
      "@stylistic/array-element-newline": [ "error", { multiline: true, minItems: 5 } ],

      // --- TypeScript ---
      "@typescript-eslint/no-unused-vars": [ "warn", { argsIgnorePattern: "^_" } ],
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/consistent-type-imports": [ "error", { prefer: "type-imports" } ],
      "@typescript-eslint/no-empty-object-type": "off",

      // --- Vue ---
      "vue/multi-word-component-names": "off",
      "vue/component-name-in-template-casing": [ "error", "PascalCase" ],
      "vue/attribute-hyphenation": [ "error", "always" ],
      "vue/attributes-order": "error",
      "vue/no-unused-vars": "warn",
      "vue/block-order": [ "error",
        {
          order: [ "template", "script", "style" ],
        } ],
      "vue/max-attributes-per-line": [ "error",
        {
          singleline: { max: 3 },
          multiline: { max: 1 },
        } ],

      // --- General ---
      "no-console": "warn",
      "eqeqeq": [ "error", "always" ],
      "prefer-const": "error",
      "no-var": "error",
    },
  },
);
