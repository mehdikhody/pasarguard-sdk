import type {
  AuthStrategy,
  HttpRequest,
  HttpResponse,
  HttpTransport,
  QueryParams,
  RequestOptions,
  RetryPolicy,
} from './core/ports'
import { createDefaultRetryPolicy } from './core/retry'
import {
  AdminRolesResource,
  AdminsResource,
  ApiKeysResource,
  ClientTemplatesResource,
  CoresResource,
  GroupsResource,
  HealthResource,
  HostsResource,
  NodesResource,
  PasskeysResource,
  SettingsResource,
  SetupResource,
  SubscriptionsResource,
  SystemResource,
  UserHwidResource,
  UsersResource,
  UserTemplatesResource,
} from './resources'
import { ApiKeyAuth, BearerAuth, FetchTransport, NoAuth, PasswordAuth, type TokenProvider } from './transport'

export type AuthConfig =
  | { type: 'password'; username: string; password: string; token?: string }
  | { type: 'apiKey'; apiKey: string }
  | { type: 'bearer'; token: TokenProvider }
  | { type: 'custom'; strategy: AuthStrategy }
  | { type: 'none' }

export interface PasarGuardOptions {
  baseUrl: string
  auth?: AuthConfig
  apiKey?: string
  username?: string
  password?: string
  token?: TokenProvider
  timeoutMs?: number
  retries?: number | RetryPolicy | false
  headers?: Record<string, string>
  fetch?: typeof globalThis.fetch
  transport?: HttpTransport
}

function validateBaseUrl(baseUrl: string, hasCustomTransport: boolean): void {
  if (!baseUrl || baseUrl.trim().length === 0) {
    throw new Error('baseUrl must be a non-empty string')
  }
  if (hasCustomTransport) return

  let parsed: URL
  try {
    parsed = new URL(baseUrl)
  } catch {
    throw new Error(`Invalid baseUrl: "${baseUrl}"`)
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error(`Unsupported baseUrl protocol "${parsed.protocol}"; expected http: or https:`)
  }
}

function resolveAuth(options: PasarGuardOptions): AuthConfig {
  if (options.auth) return options.auth
  if (options.apiKey !== undefined) return { type: 'apiKey', apiKey: options.apiKey }
  if (options.username !== undefined && options.password !== undefined) {
    return {
      type: 'password',
      username: options.username,
      password: options.password,
      token: typeof options.token === 'string' ? options.token : undefined,
    }
  }
  if (options.token !== undefined) return { type: 'bearer', token: options.token }
  return { type: 'none' }
}

function createAuthStrategy(auth: AuthConfig, transport: HttpTransport): AuthStrategy {
  switch (auth.type) {
    case 'password':
      return new PasswordAuth(transport, {
        username: auth.username,
        password: auth.password,
        token: auth.token,
      })
    case 'apiKey':
      return new ApiKeyAuth(auth.apiKey)
    case 'bearer':
      return new BearerAuth(auth.token)
    case 'custom':
      return auth.strategy
    case 'none':
      return new NoAuth()
  }
}

function resolveRetryPolicy(retries: PasarGuardOptions['retries']): RetryPolicy | null {
  if (retries === false) return null
  if (typeof retries === 'number') return createDefaultRetryPolicy({ maxRetries: retries })
  if (retries !== undefined) return retries
  return createDefaultRetryPolicy()
}

export class PasarGuard {
  readonly transport: HttpTransport
  private readonly authStrategy: AuthStrategy

  readonly health: HealthResource
  readonly setup: SetupResource
  readonly admins: AdminsResource
  readonly adminRoles: AdminRolesResource
  readonly apiKeys: ApiKeysResource
  readonly system: SystemResource
  readonly settings: SettingsResource
  readonly groups: GroupsResource
  readonly cores: CoresResource
  readonly clientTemplates: ClientTemplatesResource
  readonly hosts: HostsResource
  readonly nodes: NodesResource
  readonly users: UsersResource
  readonly subscriptions: SubscriptionsResource
  readonly userTemplates: UserTemplatesResource
  readonly userHwid: UserHwidResource
  readonly passkeys: PasskeysResource

  constructor(options: PasarGuardOptions) {
    validateBaseUrl(options.baseUrl, options.transport !== undefined)

    const resolvedAuth = resolveAuth(options)
    if (options.transport) {
      this.transport = options.transport
      this.authStrategy = createAuthStrategy(resolvedAuth, options.transport)
    } else {
      const authTransport = new FetchTransport({
        baseUrl: options.baseUrl,
        defaultHeaders: options.headers,
        timeoutMs: options.timeoutMs,
        fetch: options.fetch,
      })
      this.authStrategy = createAuthStrategy(resolvedAuth, authTransport)
      this.transport = new FetchTransport({
        baseUrl: options.baseUrl,
        auth: this.authStrategy,
        retryPolicy: resolveRetryPolicy(options.retries),
        defaultHeaders: options.headers,
        timeoutMs: options.timeoutMs,
        fetch: options.fetch,
      })
    }

    this.health = new HealthResource(this.transport)
    this.setup = new SetupResource(this.transport)
    this.admins = new AdminsResource(this.transport)
    this.adminRoles = new AdminRolesResource(this.transport)
    this.apiKeys = new ApiKeysResource(this.transport)
    this.system = new SystemResource(this.transport)
    this.settings = new SettingsResource(this.transport)
    this.groups = new GroupsResource(this.transport)
    this.cores = new CoresResource(this.transport)
    this.clientTemplates = new ClientTemplatesResource(this.transport)
    this.hosts = new HostsResource(this.transport)
    this.nodes = new NodesResource(this.transport)
    this.users = new UsersResource(this.transport)
    this.subscriptions = new SubscriptionsResource(this.transport)
    this.userTemplates = new UserTemplatesResource(this.transport)
    this.userHwid = new UserHwidResource(this.transport)
    this.passkeys = new PasskeysResource(this.transport)
  }

  async authorize(force = false, signal?: AbortSignal): Promise<string> {
    if (this.authStrategy instanceof PasswordAuth) {
      return this.authStrategy.authenticate(force, signal)
    }
    throw new Error('authorize() is only supported when using password authentication')
  }

  getAuthHeaders(signal?: AbortSignal): Promise<Record<string, string>> {
    return this.authStrategy.getAuthHeaders(signal)
  }

  request<T = unknown>(req: HttpRequest): Promise<T> {
    return this.transport.request<T>(req)
  }

  requestRaw<T = unknown>(req: HttpRequest): Promise<HttpResponse<T>> {
    return this.transport.requestRaw<T>(req)
  }

  get<T = unknown>(path: string, query?: QueryParams, options?: RequestOptions): Promise<T> {
    return this.transport.request<T>({ ...options, method: 'GET', path, query })
  }

  post<T = unknown>(
    path: string,
    body?: unknown,
    options?: RequestOptions & { query?: QueryParams; bodyType?: 'json' | 'form' }
  ): Promise<T> {
    return this.transport.request<T>({ ...options, method: 'POST', path, body })
  }

  put<T = unknown>(path: string, body?: unknown, options?: RequestOptions & { query?: QueryParams }): Promise<T> {
    return this.transport.request<T>({ ...options, method: 'PUT', path, body })
  }

  patch<T = unknown>(path: string, body?: unknown, options?: RequestOptions & { query?: QueryParams }): Promise<T> {
    return this.transport.request<T>({ ...options, method: 'PATCH', path, body })
  }

  delete<T = unknown>(path: string, query?: QueryParams, options?: RequestOptions): Promise<T> {
    return this.transport.request<T>({ ...options, method: 'DELETE', path, query })
  }
}
