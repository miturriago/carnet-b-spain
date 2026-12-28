import globals from "globals";
export default [
  { ignores: ["dist/**", "node_modules/**"] },
  {
    files: ["src/**/*.js", "tests/**/*.js", "public/sw.js", "scripts/**/*.js"],
    languageOptions: { ecmaVersion: 2023, sourceType: "module", globals: { ...globals.browser, ...globals.serviceworker, ...globals.node } },
    rules: { "no-undef": "error", "no-unused-vars": ["warn", { args: "none" }], "no-redeclare": "error", "no-dupe-keys": "error" },
  },
];
