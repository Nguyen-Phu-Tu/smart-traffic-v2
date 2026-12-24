import { createRoot } from 'react-dom/client'
import App from './App'

const rootElement = document.getElementById('root')

// Báo lỗi ngay nếu index.html thiếu điểm gắn ứng dụng React.
if (!rootElement) {
  throw new Error('Không tìm thấy phần tử #root trong index.html.')
}

createRoot(rootElement).render(<App />)
