import js from "@eslint/js";

export default [
  js.configs.recommended,
  {
    files: ["src/scripts/**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        console: "readonly",
        document: "readonly",
        window: "readonly",
      },
    },
    rules: {
      // Airbnb-inspired correctness rules; Prettier owns formatting for this repository.
      "arrow-body-style": ["error", "as-needed"],
      "array-callback-return": "error",
      "default-param-last": "error",
      "dot-notation": "error",
      eqeqeq: ["error", "always"],
      "no-alert": "error",
      "no-duplicate-imports": "error",
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "no-else-return": "error",
      "no-eval": "error",
      "no-new-func": "error",
      "no-param-reassign": ["error", { props: false }],
      "no-plusplus": ["error", { allowForLoopAfterthoughts: true }],
      "no-return-assign": "error",
      "no-useless-concat": "error",
      "no-useless-return": "error",
      "no-var": "error",
      "object-shorthand": "error",
      "prefer-arrow-callback": "error",
      "prefer-const": "error",
      "prefer-object-spread": "error",
      "prefer-spread": "error",
      "prefer-template": "error",
      radix: "error",
    },
  },
];
