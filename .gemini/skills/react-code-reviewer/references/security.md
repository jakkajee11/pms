# React Security

## XSS Prevention
- React escapes variables by default, but be wary of:
  - `dangerouslySetInnerHTML`: ALWAYS sanitize the input using a library like DOMPurify.
  - `href="javascript:..."`: Avoid dynamic URLs that might contain executable code.

## Secret Management
- NEVER hardcode API keys or secrets in frontend code. Use environment variables and ensure they are not exposed to the public bundle unless intended.
