import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const isVercel = Boolean(process.env.VERCEL);
const isGitHubActions = process.env.GITHUB_ACTIONS === 'true';

const base =
  process.env.VITE_BASE_PATH ||
  (isVercel ? '/' : isGitHubActions ? '/svet-ochmaydigan-kun/' : '/');

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
});
