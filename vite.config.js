import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Same port and output folder as the Create React App setup this replaced.
  server: { port: 3000 },
  build: { outDir: 'build' },
});
