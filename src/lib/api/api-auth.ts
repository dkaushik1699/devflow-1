import { ApiActionOptions, ApiAuthProvider, ApiHeaders } from './api-types';

const getCookieValue = (name: string): string | null => {
  if (typeof document === 'undefined' || !document.cookie) {
    return null;
  }

  const matches = document.cookie.match('(?:^|; )' + name.replace(/([.*+?^${}()|[\]\\])/g, '\\$1') + '=([^;]*)');
  return matches ? decodeURIComponent(matches[1]) : null;
};

export const cookieAuthProvider: ApiAuthProvider = {
  getToken: () => getCookieValue('authToken'),
  getAuthHeaders: (token: string) => ({
    Authorization: `Bearer ${token}`,
  }),
};

export const resolveAuthHeaders = async (
  options: ApiActionOptions,
): Promise<ApiHeaders> => {
  if (options.isAuth === false) {
    return {}; 
  }

  const provider = options.authProvider ?? cookieAuthProvider;
  const token = await provider.getToken();

  if (!token) {
    return {};
  }

  return provider.getAuthHeaders?.(token) ?? { Authorization: `Bearer ${token}` };
};
