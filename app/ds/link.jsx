// The DS doesn't depend on the router. Components render links through
// <DSLink>; the app plugs its router link in with <LinkProvider>.
import { createContext, useContext } from "react";

const LinkContext = createContext(null);

export function LinkProvider({ component, children }) {
  return <LinkContext.Provider value={component}>{children}</LinkContext.Provider>;
}

const EXTERNAL = /^(https?:|mailto:|tel:|#)/;

/** An <a>, or the app's router link for internal paths. */
export function DSLink({ href, children, ...rest }) {
  const Router = useContext(LinkContext);
  if (!Router || EXTERNAL.test(href)) return <a href={href} {...rest}>{children}</a>;
  return <Router href={href} {...rest}>{children}</Router>;
}
