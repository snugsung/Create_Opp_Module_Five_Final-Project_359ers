let lastRedirectTs = 0;
let lastTarget = "";

/**
 * Convert an error or Response into an HTTP-ish status code for routing.
 * - status 0 = network failure (backend down)
 * - Response.status or enhancedError.status = use that
 * - otherwise fallback 500
 */
export const toErrorCode = (errOrResponse) => {
  if (errOrResponse?.status === 0) return 503;

  if (typeof errOrResponse?.status === "number" && errOrResponse.status > 0) {
    return errOrResponse.status;
  }

  return 500;
};

/**
 * Redirect to /error/:code, with a small guard to prevent redirect spam during rapid clicks
 * or multiple failing requests firing at once.
 */
export const redirectToError = (navigate, errOrResponse) => {
  const code = toErrorCode(errOrResponse);
  const target = `/error/${code}`;

  const now = Date.now();
  const withinGuardWindow = now - lastRedirectTs < 600;

  if (withinGuardWindow && lastTarget === target) return;

  lastRedirectTs = now;
  lastTarget = target;

  navigate(target, { replace: true });
};
