import { ApiKeyAuth, BearerAuth, NoAuth, PasswordAuth, type TokenProvider } from './adapters/auth'
import { createAuthMiddleware, createRetryMiddleware, FetchTransport, PipelineTransport } from './adapters/http'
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
} from './adapters/resources'
import type { AuthStrategy, HttpRequest, HttpResponse, HttpTransport, Middleware, RetryPolicy } from './core/ports'
import { createDefaultRetryPolicy } from './core/retry'

export type AuthConfig =
  | { type: 'password'; username: string; password: string; token?: string }
  | { type: 'apiKey'; apiKey: string }
  | { type: 'bearer'; token: TokenProvider }
  | { type: 'custom'; strategy: AuthStrategy }
  | { type: 'none' }

export interface PasarGuardClientConfig {
  baseUrl: string
  auth?: AuthConfig
  timeoutMs?: number
  retries?: number | RetryPolicy | false
  headers?: Record<string, string>
  middleware?: readonly Middleware[]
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

function createAuthStrategy(auth: AuthConfig | undefined, transport: HttpTransport): AuthStrategy {
  switch (auth?.type ?? 'none') {
    case 'password': {
      const cfg = auth as Extract<AuthConfig, { type: 'password' }>
      return new PasswordAuth(transport, {
        username: cfg.username,
        password: cfg.password,
        token: cfg.token,
      })
    }
    case 'apiKey':
      return new ApiKeyAuth((auth as Extract<AuthConfig, { type: 'apiKey' }>).apiKey)
    case 'bearer':
      return new BearerAuth((auth as Extract<AuthConfig, { type: 'bearer' }>).token)
    case 'custom':
      return (auth as Extract<AuthConfig, { type: 'custom' }>).strategy
    case 'none':
      return new NoAuth()
  }
}

function resolveRetryPolicy(retries: PasarGuardClientConfig['retries']): RetryPolicy | null {
  if (retries === false) return null
  if (typeof retries === 'number') return createDefaultRetryPolicy({ maxRetries: retries })
  if (retries !== undefined) return retries
  return createDefaultRetryPolicy()
}

export class PasarGuardClient {
  private readonly transport: HttpTransport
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

  constructor(config: PasarGuardClientConfig) {
    validateBaseUrl(config.baseUrl, config.transport !== undefined)

    const baseTransport =
      config.transport ??
      new FetchTransport({
        baseUrl: config.baseUrl,
        defaultHeaders: config.headers,
        timeoutMs: config.timeoutMs,
        fetch: config.fetch,
      })

    this.authStrategy = createAuthStrategy(config.auth, baseTransport)

    const retryPolicy = resolveRetryPolicy(config.retries)
    const middlewares: Middleware[] = [
      ...(config.middleware ?? []),
      ...(retryPolicy ? [createRetryMiddleware(retryPolicy)] : []),
      createAuthMiddleware(this.authStrategy),
    ]

    this.transport = new PipelineTransport(baseTransport, middlewares, this.authStrategy)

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
    throw new Error('authorize() is only supported when auth.type is "password"')
  }

  getAuthHeaders(signal?: AbortSignal): Promise<Record<string, string>> {
    return this.authStrategy.getAuthHeaders(signal)
  }

  request<T = unknown>(req: HttpRequest): Promise<HttpResponse<T>> {
    return this.transport.request<T>(req)
  }
}

export function createPasarGuardClient(config: PasarGuardClientConfig): PasarGuardClient {
  return new PasarGuardClient(config)
}
