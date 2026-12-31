import {createAuth0Client} from '@auth0/auth0-spa-js';

export default async function createAuth(options) {
  if (!options.clientId) {
    throw new Error('clientId is required');
  }
  const client = await createAuth0Client({
    domain: 'tridnguyen.auth0.com',
    clientId: options.clientId,
    cacheLocation: 'localstorage',
    useRefreshTokens: true,
    // The fallback uses a hidden iframe. If that fails, for example because the
    // browser blocks third-party cookies, the SDK clears all cached tokens.
    useRefreshTokensFallback: options.useRefreshTokensFallback ?? true,
    authorizationParams: {
      ...options.authorizationParams
    }
  });
  return client;
}
