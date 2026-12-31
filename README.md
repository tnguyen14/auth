# Auth

> Helper functions to work with Auth0

## Usage

### SPA

```js
import createAuth from "@tridnguyen/auth/spa";

const auth0 = await createAuth({
  clientId
  authorizationParams: {
    redirect_uri: window.location.href,
    audience: 'https://lists.cloud.tridnguyen.com',
    scope: 'openid profile email'
  }
});

await auth0.getTokenSilently({
  authorizationParams: {
    audience: 'https://lists.cloud.tridnguyen.com',
    scope: 'read:list write:list'
  }
});

await auth0.logout({
  logoutParams: {
    returnTo: window.location.href
  }
})
```

#### `useRefreshTokensFallback`

Defaults to `true`: without a usable refresh token, `getTokenSilently` asks Auth0
for a token in a hidden iframe. If the browser blocks third-party cookies, that
fails with `login_required` and clears every cached token, logging the user out.

Pass `false` in apps that need tokens for more than one audience. `getTokenSilently`
then throws `missing_refresh_token` and keeps the cached tokens, and the app can
call `loginWithRedirect` for that audience:

```js
const auth0 = await createAuth({
  clientId,
  useRefreshTokensFallback: false,
  authorizationParams
});
```

### Machine to machine

```js
import { getToken } from "@tridnguyen/auth/server";

const token = await getToken({
  clientId,
  clientSecret,
  audience
})
```
