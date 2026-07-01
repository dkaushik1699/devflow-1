export type ApiHeaders = Record<string, string | number | boolean | undefined>;

export interface ApiAuthProvider {
  getToken(): Promise<string | null> | string | null;
  getAuthHeaders?(token: string): ApiHeaders;
}

export interface ApiActionOptions {
  baseURL?: string;
  headers?: ApiHeaders;
  query?: Record<string, string | number | boolean | null | undefined>;
  isAuth?: boolean;
  authProvider?: ApiAuthProvider;
  timeoutMs?: number;
}

export interface ApiResponse<TData = unknown> {
  status: number;
  headers: Record<string, string | string[] | undefined>;
  data: TData;
}
