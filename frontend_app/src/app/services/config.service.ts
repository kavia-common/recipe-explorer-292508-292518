import { Injectable } from '@angular/core';

export type FeatureFlags = {
  useApi?: boolean;
};

/**
 * Reads window.__env (or globalThis.__env in SSR) and exposes config and flags.
 */
@Injectable({ providedIn: 'root' })
export class ConfigService {
  private _env: Record<string, any> = {};
  private _flags: FeatureFlags = {};

  // PUBLIC_INTERFACE
  init(): void {
    /** Initialize configuration by reading runtime __env from the global object */
    const g: any = (typeof globalThis !== 'undefined' ? (globalThis as any) : {}) || {};
    this._env = (g.__env || {}) as Record<string, any>;

    const rawFlags = (this._env['NG_APP_FEATURE_FLAGS'] || '').toString();
    const flagsSet = new Set(
      rawFlags
        .split(',')
        .map((s: string) => s.trim().toLowerCase())
        .filter((s: string) => !!s)
    );

    this._flags = {
      useApi: flagsSet.has('useapi') || flagsSet.has('use_api') || flagsSet.has('use-api'),
    };
  }

  // PUBLIC_INTERFACE
  get env(): Record<string, any> {
    /** Raw env configuration dictionary from runtime */
    return this._env;
  }

  // PUBLIC_INTERFACE
  get flags(): FeatureFlags {
    /** Parsed feature flags. */
    return this._flags;
  }

  // PUBLIC_INTERFACE
  get apiBase(): string | undefined {
    /** API base URL if provided. */
    return (this._env['NG_APP_API_BASE'] || this._env['NG_APP_BACKEND_URL']) as string | undefined;
  }
}
