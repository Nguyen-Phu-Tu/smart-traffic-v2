import { useHealth } from './hooks/useHealth'
import './App.css'

export default function App() {
  const { state, retry } = useHealth()

  return (
    <main>
      <h1>Smart Traffic V2</h1>
      <p role="status" className={state.status}>
        {state.status === 'checking' && 'Đang kiểm tra kết nối…'}
        {state.status === 'connected' && 'Đã kết nối với Smart Traffic V2'}
        {state.status === 'error' && state.message}
      </p>
      {state.status === 'error' && (
        <button type="button" onClick={retry}>Thử lại</button>
      )}
    </main>
  )
}
