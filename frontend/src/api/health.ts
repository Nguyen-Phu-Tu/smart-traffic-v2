import { getJson, ResponseError } from './httpClient'

export async function checkHealth(signal: AbortSignal): Promise<void> {
  const data = await getJson('/health', signal)

  // Kiểm tra dữ liệu thực tế, kể cả trường thừa, độc lập với thứ tự khóa.
  if (
    typeof data !== 'object' ||
    data === null ||
    Array.isArray(data) ||
    Object.keys(data).length !== 2 ||
    !('status' in data) ||
    data.status !== 'ok' ||
    !('application' in data) ||
    data.application !== 'Smart Traffic V2'
  ) {
    throw new ResponseError('Dữ liệu phản hồi không đúng định dạng của Smart Traffic V2.')
  }
}
