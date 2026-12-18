/**
 * Shape of the `handle` a route module exports, read by layouts through
 * `useMatches`. React Router types `handle` as `unknown`, so a layout casts it
 * to this interface.
 */
export interface RouteHandle {
  /**
   * Renders the route without the app header, so the route owns the whole
   * viewport.
   */
  hideHeader?: boolean;
}
