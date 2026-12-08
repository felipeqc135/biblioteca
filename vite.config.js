import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Configuração do Vite com React e Tailwind CSS.
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
