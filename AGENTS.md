# AGENTS.md

## Cursor Cloud specific instructions

AngularJS 1.x library wrapping Auth0.js. Provides `angularAuth0Provider` for integrating Auth0 into AngularJS apps.

### Node.js version

**Requires Node.js 10** (`nvm use 10`). Gulp 3 is incompatible with Node.js >= 12 (`primordials is not defined` error).

### Build

```
nvm use 10 && npm install && npx gulp build
```

Produces `dist/angular-auth0.js` and `dist/angular-auth0.min.js`. Pre-built dist files are committed, so the build is only needed after editing `angular-auth0.js`.
