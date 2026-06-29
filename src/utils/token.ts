const TOKEN_KEY = 'token';

/** 获取存储的 token */
export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

/** 存储 token */
export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

/** 移除 token */
export function removeToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

/**
 * 从当前 URL 中提取 token 参数，存储后清理 URL。
 * 用于 SSO 登录回调场景：回调 URL 形如 /path?token=xxx&other=yyy。
 * @returns 提取到的 token，若无则返回 null
 */
export function extractTokenFromURL(): string | null {
  const urlParams = new URL(window.location.href).searchParams;
  const token = urlParams.get('token');
  if (!token) return null;

  setToken(token);

  // 清理 URL 中的 token 参数
  urlParams.delete('token');
  const search = urlParams.toString();
  const newUrl =
    window.location.pathname +
    (search ? `?${search}` : '') +
    window.location.hash;
  window.history.replaceState({}, '', newUrl);

  return token;
}
