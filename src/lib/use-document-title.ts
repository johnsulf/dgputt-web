import { useEffect } from "react";

/**
 * Sets the browser tab title from a client component, for pages whose name
 * comes from data loaded after login (leagues, events). Does nothing until
 * `name` is known, so the route's own metadata title shows while loading.
 */
export function useDocumentTitle(name: string | null | undefined) {
  useEffect(() => {
    if (!name) return;
    document.title = `${name} - dgputt`;
  }, [name]);
}
