import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';

export default defineConfig({
  base: '/axd-playground-v2/',
  define: {
    // react-native-web references `global` which doesn't exist in browsers
    global: 'globalThis',
  },
  plugins: [
    svgr({
      svgrOptions: { exportType: 'default', ref: true, svgo: false, titleProp: true },
      include: '**/*.svg',
    }),
    react({ include: /\.(jsx?|tsx?)$/ }),
  ],
  resolve: {
    alias: {
      'react-native': 'react-native-web',
    },
    extensions: ['.web.tsx', '.web.ts', '.web.js', '.web.jsx', '.tsx', '.ts', '.js', '.jsx', '.json'],
  },
  server: {
    port: 3205,
    strictPort: true,
    open: true,
  },
});
