/**
 * Session Management
 * هر کاربر یک sessionId منحصر به فرد دارد که در localStorage ذخیره می‌شود
 */

export function getSessionId(): string {
  if (typeof window === 'undefined') return '';
  
  let sessionId = localStorage.getItem('weather_session_id');
  
  if (!sessionId) {
    // ساخت یک sessionId منحصر به فرد
    sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('weather_session_id', sessionId);
  }
  
  return sessionId;
}

export function clearSession(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('weather_session_id');
}
