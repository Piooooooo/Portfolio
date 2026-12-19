/** A link is only rendered when it actually points somewhere. */
export const isLive = (href?: string) => Boolean(href) && href !== "#";
