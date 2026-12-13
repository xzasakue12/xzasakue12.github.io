import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Using relative base './' ensures all assets resolve properly both on
// https://<username>.github.io/ and https://<username>.github.io/<repo-name>/
export default defineConfig({
  base: './',
  plugins: [react()],
});
