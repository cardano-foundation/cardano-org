// Sends a page_view on client-side navigation, like the upstream gtag plugin,
// but only after analytics has been loaded with the visitor's consent. The
// first page view is sent by gtag('config') itself.
const clientModule = {
  onRouteDidUpdate({ location, previousLocation }) {
    if (typeof window === 'undefined' || !window.cardanoAnalytics?.loaded) return;
    if (
      !previousLocation ||
      (location.pathname === previousLocation.pathname &&
        location.search === previousLocation.search &&
        location.hash === previousLocation.hash)
    ) {
      return;
    }
    // react-helmet-async updates the title in the next tick, so wait for it
    // (see facebook/docusaurus#7420).
    setTimeout(() => {
      window.gtag('set', 'page_path', location.pathname + location.search + location.hash);
      window.gtag('event', 'page_view');
    });
  },
};

export default clientModule;
