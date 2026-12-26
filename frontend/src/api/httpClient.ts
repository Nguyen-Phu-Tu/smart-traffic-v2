const BASE_URL = 'http://localhost:8000'

// Chỉ các thông báo do ứng dụng tạo mới được đưa lên giao diện.
export class ResponseError extends Error {}

export async function getJson(path: string, signal: AbortSignal): Promise<unknown> {
  const response = await fetch(BASE_URL + path, {
    method: 'GET',
    credentials: 'omit',
    signal,
  })

  // Hợp đồng yêu cầu đúng 200, kể cả các mã 2xx khác cũng không đạt.
  if (response.status !== 200) {
    throw new ResponseError(`Máy chủ trả về HTTP ${response.status}. Cần HTTP 200.`)
  }

  try {
    return await response.json()
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new ResponseError('Phản hồi của máy chủ không phải JSON hợp lệ.')
    }
    // Việc đọc body cũng có thể bị hủy hoặc mất kết nối.
    throw error
  }
}
