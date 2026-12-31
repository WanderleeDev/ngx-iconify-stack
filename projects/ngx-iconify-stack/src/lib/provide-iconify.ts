import {
  inject,
  PLATFORM_ID,
  provideEnvironmentInitializer,
  makeEnvironmentProviders,
  EnvironmentProviders,
  ErrorHandler,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NGX_ICONIFY_CONFIG, NgxIconifyConfig } from './icon.config';

export function provideIconifyStack(config: NgxIconifyConfig = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: NGX_ICONIFY_CONFIG, useValue: config },
    provideEnvironmentInitializer(() => {
      const platformId = inject(PLATFORM_ID);
      if (!isPlatformBrowser(platformId)) return;

      const errorHandler = inject(ErrorHandler);

      // Only load iconify-icon when the CDN fallback is actually needed:
      // - no offline collections (pure CDN mode), or
      // - an API provider is configured (custom CDN endpoint).
      // In pure offline mode (offlineCollections present, no apiProvider),
      // skip the dynamic import entirely to avoid noise and the peer-dep warning.
      const needsWebComponent =
        !config.offlineCollections?.length || !!config.apiProvider;

      if (!needsWebComponent) return;

      import('iconify-icon')
        .then(({ addCollection, addAPIProvider }) => {
          if (config.apiProvider) {
            addAPIProvider(config.apiProvider.name, {
              resources: [config.apiProvider.resource],
            });
          }
          config.offlineCollections?.forEach((set) => addCollection(set));
        })
        .catch((err: unknown) => {
          // The dynamic import can only fail when the iconify-icon peer
          // dependency is missing — surface an actionable hint instead of an
          // opaque module-not-found error.
          console.warn(
            "ngx-iconify-stack: could not load 'iconify-icon' — install iconify-icon " +
              'as a dependency to enable the CDN fallback.',
          );
          const error = err instanceof Error ? err : new Error(String(err));
          errorHandler.handleError(error);
        });
    }),
  ]);
}
