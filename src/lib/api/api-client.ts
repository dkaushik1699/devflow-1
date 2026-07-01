import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import { ApiRoutes } from './api-routes';
import { ApiActionOptions, ApiResponse } from './api-types';
import { resolveAuthHeaders } from './api-auth';

const buildAxiosInstance = (options: ApiActionOptions): AxiosInstance =>
  axios.create({
    baseURL: options.baseURL ?? ApiRoutes.BASE_URL,
    timeout: options.timeoutMs ?? 15000,
  });

export abstract class ApiAction<TResponse> {
  protected axios: AxiosInstance;
  protected options: ApiActionOptions;

  constructor(protected path: string, options?: ApiActionOptions) {
    this.options = {
      isAuth: true,
      ...options,
    };
    this.axios = buildAxiosInstance(this.options);
  }

  protected async request<T>(config: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const authHeaders = await resolveAuthHeaders(this.options);
    const headers = {
      ...authHeaders,
      ...this.options.headers,
      ...(config.headers ?? {}),
    } as Record<string, string | number | boolean | undefined>;

    const response: AxiosResponse<T> = await this.axios.request({
      ...config,
      url: this.path,
      headers,
      params: this.options.query,
    });

    return {
      status: response.status,
      headers: response.headers as Record<string, string | string[] | undefined>,
      data: response.data,
    };
  }

  public abstract execute(): Promise<ApiResponse<TResponse>>;
}

 // GET REQUEST METHOD
export class GetAction<TResponse> extends ApiAction<TResponse> {
  constructor(path: string, options?: ApiActionOptions) {
    super(path, options);
  }

  public execute(): Promise<ApiResponse<TResponse>> {
    return this.request<TResponse>({ method: 'GET' });
  }
}

// POST REQUEST METHOD
export class PostAction<TRequest, TResponse> extends ApiAction<TResponse> {
  constructor(path: string, private payload: TRequest, options?: ApiActionOptions) {
    super(path, options);
  }

  public execute(): Promise<ApiResponse<TResponse>> {
    return this.request<TResponse>({ method: 'POST', data: this.payload });
  }
}


// PUT REQUEST METHOD
export class PutAction<TRequest, TResponse> extends ApiAction<TResponse> {
  constructor(path: string, private payload: TRequest, options?: ApiActionOptions) {
    super(path, options);
  }

  public execute(): Promise<ApiResponse<TResponse>> {
    return this.request<TResponse>({ method: 'PUT', data: this.payload });
  }
}


// PATCH REQUEST METHOD
export class PatchAction<TRequest, TResponse> extends ApiAction<TResponse> {
  constructor(path: string, private payload: TRequest, options?: ApiActionOptions) {
    super(path, options);
  }

  public execute(): Promise<ApiResponse<TResponse>> {
    return this.request<TResponse>({ method: 'PATCH', data: this.payload });
  }
}


// DELETE REQUEST METHOD
export class DeleteAction<TResponse> extends ApiAction<TResponse> {
  constructor(path: string, options?: ApiActionOptions) {
    super(path, options);
  }

  public execute(): Promise<ApiResponse<TResponse>> {
    return this.request<TResponse>({ method: 'DELETE' });
  }
}

export const apiActions = {
  GetAction,
  PostAction,
  PutAction,
  PatchAction,
  DeleteAction,
};
