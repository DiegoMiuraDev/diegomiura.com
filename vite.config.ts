import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import { portfolioAgentPlugin } from "./server/plugin.ts";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [react(), portfolioAgentPlugin(env)],
  };
});
