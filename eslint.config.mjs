// eslint-config-next 16 ya exporta configuracion plana: no hace falta FlatCompat.
import coreWebVitals from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

const eslintConfig = [
  ...coreWebVitals,
  ...typescript,
  {
    ignores: [".next/**", "out/**", "node_modules/**", "next-env.d.ts", "scripts/**"],
  },
];

export default eslintConfig;
