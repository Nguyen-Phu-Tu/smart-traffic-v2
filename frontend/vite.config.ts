import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: 'localhost',
    port: 5173,
    // Dừng nếu cổng đã bị chiếm để địa chỉ truy cập luôn cố định.
    strictPort: true,
  },
})
