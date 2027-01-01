import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // host: true lets other players on the network open the game
  server: { port: 3000, strictPort: true, host: true },
  build: { outDir: 'build' },
  test: { environment: 'jsdom', globals: true },
});
