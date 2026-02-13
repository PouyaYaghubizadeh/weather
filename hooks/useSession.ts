import { useEffect, useState } from 'react';
import { getSessionId } from '@/lib/session';

export function useSession() {
  const [sessionId, setSessionId] = useState<string>('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const id = getSessionId();
    setSessionId(id);
  }, []);

  // Return empty string during SSR to avoid hydration mismatch
  if (!mounted) return '';
  
  return sessionId;
}
