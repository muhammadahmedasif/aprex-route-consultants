import type { VercelRequest, VercelResponse } from '@vercel/node';

// ============================================================================
// CORS & Security Headers
// ============================================================================

/**
 * Configure secure CORS headers based on origin validation.
 * Never allows wildcard '*' when credentials or private APIs are involved.
 */
export function applyCorsAndSecurityHeaders(req: VercelRequest, res: VercelResponse): boolean {
  // Disallow caching of API responses
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');

  const origin = (req.headers.origin as string) || '';
  const host = (req.headers.host as string) || '';
  const allowedOriginEnv = process.env.ALLOWED_ORIGIN;

  let isAllowed = false;

  if (!origin) {
    // Same-origin or server-to-server request
    isAllowed = true;
  } else {
    try {
      const originUrl = new URL(origin);
      
      // Match explicit environment configuration if set
      if (allowedOriginEnv && (origin === allowedOriginEnv || allowedOriginEnv.split(',').map(s => s.trim()).includes(origin))) {
        isAllowed = true;
      }
      // Match current host (same host origin)
      else if (originUrl.host === host) {
        isAllowed = true;
      }
      // Allow local development ports
      else if (originUrl.hostname === 'localhost' || originUrl.hostname === '127.0.0.1') {
        isAllowed = true;
      }
      // Allow Vercel preview/production deployments for this project
      else if (
        originUrl.hostname.endsWith('.vercel.app') ||
        originUrl.hostname === 'apexrouteconsultants.com' ||
        originUrl.hostname.endsWith('.apexrouteconsultants.com')
      ) {
        isAllowed = true;
      }
    } catch {
      isAllowed = false;
    }
  }

  if (isAllowed && origin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
    res.setHeader('Access-Control-Max-Age', '86400');
  }

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return true; // handled preflight
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    res.status(405).json({ success: false, error: 'Method not allowed.' });
    return true; // handled rejection
  }

  return false; // proceed to handler
}

// ============================================================================
// In-Memory Rate Limiter (Sliding Window per instance)
// ============================================================================

interface RateLimitRecord {
  timestamps: number[];
}

const rateLimitStore = new Map<string, RateLimitRecord>();

// Clean up stale entries every 5 minutes to prevent memory leaks
setInterval(() => {
  const now = Date.now();
  for (const [key, record] of rateLimitStore.entries()) {
    record.timestamps = record.timestamps.filter(ts => now - ts < 300000);
    if (record.timestamps.length === 0) {
      rateLimitStore.delete(key);
    }
  }
}, 300000).unref?.();

/**
 * Enforces sliding-window rate limit per client IP.
 * @param req VercelRequest
 * @param res VercelResponse
 * @param maxRequests Maximum requests allowed within windowMs
 * @param windowMs Time window in milliseconds (default: 60,000ms = 1 min)
 * @returns true if rate limit was exceeded and response sent, false if request is allowed
 */
export function checkRateLimit(
  req: VercelRequest,
  res: VercelResponse,
  maxRequests: number = 5,
  windowMs: number = 60000
): boolean {
  const forwarded = req.headers['x-forwarded-for'];
  const ip = typeof forwarded === 'string'
    ? forwarded.split(',')[0].trim()
    : (req.headers['x-real-ip'] as string) || req.socket.remoteAddress || 'unknown-ip';

  const routeKey = `${req.url || 'api'}:${ip}`;
  const now = Date.now();

  let record = rateLimitStore.get(routeKey);
  if (!record) {
    record = { timestamps: [] };
    rateLimitStore.set(routeKey, record);
  }

  // Filter timestamps within current window
  record.timestamps = record.timestamps.filter(ts => now - ts < windowMs);

  if (record.timestamps.length >= maxRequests) {
    const oldestTimestamp = record.timestamps[0];
    const retryAfter = Math.ceil((windowMs - (now - oldestTimestamp)) / 1000);
    res.setHeader('Retry-After', Math.max(retryAfter, 1));
    res.status(429).json({
      success: false,
      error: 'Too many requests. Please wait a moment before trying again.',
    });
    return true; // blocked
  }

  record.timestamps.push(now);
  return false; // allowed
}

// ============================================================================
// Sanitization & Validation Helpers
// ============================================================================

/**
 * Escapes characters with special meaning in HTML to prevent HTML and email injection.
 */
export function escapeHtml(str: unknown): string {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Basic RFC 5322 compliant email regex test.
 */
export function isValidEmail(email: unknown): boolean {
  if (typeof email !== 'string' || email.length > 254) return false;
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  return emailRegex.test(email.trim());
}

/**
 * Validate phone number string (allows leading +, digits, spaces, hyphens, brackets).
 */
export function isValidPhone(phone: unknown): boolean {
  if (typeof phone !== 'string') return false;
  const trimmed = phone.trim();
  if (trimmed.length < 5 || trimmed.length > 30) return false;
  const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]*$/;
  return phoneRegex.test(trimmed);
}

/**
 * Checks for honeypot bot trap fields.
 * If filled, this indicates automated submission by a bot.
 */
export function isHoneypotTriggered(body: any): boolean {
  if (!body || typeof body !== 'object') return false;
  // Common honeypot field names
  const hpValue = body._hp || body.hp_check || body.website;
  return typeof hpValue === 'string' && hpValue.trim().length > 0;
}

// ============================================================================
// Centralized Error Handler
// ============================================================================

/**
 * Safely logs internal error details on the server while returning a sanitized,
 * user-friendly error response to the client.
 */
export function handleApiError(
  res: VercelResponse,
  context: string,
  error: any,
  userMessage: string = 'Unable to process your request at this time. Please try again later.'
) {
  // Secure server-side logging without leaking to client
  console.error(`[API ERROR] ${context}:`, {
    message: error?.message || 'Unknown error',
    code: error?.code,
    name: error?.name,
    stack: process.env.NODE_ENV === 'development' ? error?.stack : undefined,
  });

  return res.status(500).json({
    success: false,
    error: userMessage,
  });
}

