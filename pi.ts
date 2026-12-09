const PI_API_BASE = process.env.PI_API_BASE_URL || 'https://api.minepi.com/v2';

export function requirePiApiKey() {
  const key = process.env.PI_API_KEY;
  if (!key) throw new Error('PI_API_KEY is not configured on the server.');
  return key;
}

export async function piRequest(path: string, options: RequestInit = {}, auth: 'key' | 'bearer' = 'key', token?: string) {
  const credential = auth === 'key' ? requirePiApiKey() : token;
  if (!credential) throw new Error('Missing Pi access token.');
  const response = await fetch(`${PI_API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: auth === 'key' ? `Key ${credential}` : `Bearer ${credential}`,
      ...(options.headers || {}),
    },
    cache: 'no-store',
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = typeof payload?.error === 'string' ? payload.error : `Pi Platform API returned ${response.status}`;
    throw new Error(message);
  }
  return payload;
}

export function bearerToken(request: Request) {
  const header = request.headers.get('authorization') || '';
  if (!header.startsWith('Bearer ')) return null;
  return header.slice(7).trim() || null;
}
