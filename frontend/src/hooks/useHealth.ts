import { useEffect, useState } from 'react'
import { checkHealth } from '../api/health'
import { ResponseError } from '../api/httpClient'

const TIMEOUT_MS = 5000

type HealthState =
  | { status: 'checking' }
  | { status: 'connected' }
  | { status: 'error'; message: string }

export function useHealth() {
  const [state, setState] = useState<HealthState>({ status: 'checking' })
  const isChecking = state.status === 'checking'

  useEffect(() => {
    if (!isChecking) return

    const controller = new AbortController()
    const { signal } = controller
    const timer = window.setTimeout(() => {
      controller.abort()
      setState({ status: 'error', message: 'Đã hết thời gian chờ phản hồi từ máy chủ.' })
    }, TIMEOUT_MS)

    async function runCheck() {
      try {
        await checkHealth(signal)
        if (!signal.aborted) setState({ status: 'connected' })
      } catch (error) {
        // Bỏ qua lượt đã hết hạn hoặc đã bị React dọn dẹp.
        if (signal.aborted) return
        const message = error instanceof ResponseError
          ? error.message
          : 'Không thể kết nối với máy chủ. Hãy kiểm tra kết nối và thử lại.'
        setState({ status: 'error', message })
      } finally {
        window.clearTimeout(timer)
      }
    }

    void runCheck()
    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [isChecking])

  function retry() {
    if (state.status === 'error') setState({ status: 'checking' })
  }

  return { state, retry }
}
