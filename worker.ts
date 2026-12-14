export interface Env {
  ASSETS: Fetcher;
}

/** Serves the Vite SPA build from Workers static assets. */
export default {
  fetch(request: Request, env: Env) {
    return env.ASSETS.fetch(request);
  },
};
