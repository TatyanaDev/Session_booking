module.exports = {
  root: true,
  parser: "@typescript-eslint/parser",
  parserOptions: {
    project: ["./tsconfig.json"],
    tsconfigRootDir: __dirname,
    sourceType: "module",
    ecmaVersion: 2020,
    ecmaFeatures: {
      jsx: true,
    },
  },
  plugins: ["@typescript-eslint"],
  extends: ["airbnb", "airbnb/hooks", "airbnb-typescript"],
  ignorePatterns: [".next/", "node_modules/", "build/", "out/", "next-env.d.ts", ".eslintrc.cjs"],
};
