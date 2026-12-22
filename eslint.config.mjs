import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // public/play holds the prebuilt browser versions of the games, copied as-is from their own projects
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", ".taste-skill/**", "public/play/**"]),
]);

export default eslintConfig;
