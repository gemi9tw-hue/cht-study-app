import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // 使用相對路徑 './'，無論部署在 GitHub Pages 子路徑 (username.github.io/repo/) 或自訂網域皆可正常運作
  base: './',
});
