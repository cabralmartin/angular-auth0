# angular-auth0 Build & Setup

## Project Overview
- Angular 1.x wrapper library for Auth0.js
- Source file: `angular-auth0.js`
- Build output: `dist/angular-auth0.js` and `dist/angular-auth0.min.js`
- No test suite exists in this repo
- No CI/CD configured

## Build System
- Uses **gulp 4** with plugins: gulp-concat, gulp-ng-annotate, gulp-uglify, gulp-rename
- Gulpfile: `gulpfile.js`

## Key Commands
- Install dependencies: `npm install`
- Build: `npx gulp build`
- Default gulp task also runs build: `npx gulp`

## Package Management
- npm for dev dependencies (gulp build tooling)
- Bower for runtime dependencies (angular, auth0.js) — declared in `bower.json` but bower_components are not committed

## Notes
- The project was originally built with gulp 3 (required Node 10). It has been upgraded to gulp 4 which works with modern Node (tested on Node 22).
- There are no tests — all verification is manual by loading the built library in an Angular 1.x app.
- The `dist/` directory contains pre-built files that are committed to the repo.
