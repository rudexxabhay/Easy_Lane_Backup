/**
 * Temporary public website maintenance switch.
 * Set enabled to false to restore the existing public route handling.
 * Routes listed below belong to applications/portals and remain available.
 */
export const maintenanceMode = {
  enabled: true,
  exactExcludedPaths: [
    '/privacy-policy',
    '/admin',
    '/admin/login',
    '/client-dashboard',
    '/vendor-dashboard',
    '/driver-app',
    '/operations-dashboard',
    '/platform/tms',
  ],
  excludedRoutePrefixes: [
    '/admin',
    '/client-dashboard',
    '/vendor-dashboard',
    '/driver-app',
    '/operations-dashboard',
    '/platform/tms',
  ],
};

export function shouldShowMaintenancePage(pathname) {
  if (!maintenanceMode.enabled) return false;

  if (maintenanceMode.exactExcludedPaths.includes(pathname)) return false;

  return !maintenanceMode.excludedRoutePrefixes.some((path) => pathname.startsWith(`${path}/`));
}
