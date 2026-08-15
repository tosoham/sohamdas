"use client";

import { useEffect, useRef } from "react";
import { site } from "@/content/site";

/**
 * Renders the email address without ever putting a contiguous `user@domain`
 * string into the served HTML. The address is split across elements in markup
 * and the mailto: href is written straight onto the DOM node after mount,
 * which defeats the naive regex scrapers that harvest addresses from source.
 *
 * The href is set via a ref rather than state: this is a one-way sync into an
 * external system (the DOM), so it needs no re-render.
 */
export function EmailLink({ className }: { className?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (el) el.href = `mailto:${site.emailUser}@${site.emailDomain}`;
  }, []);

  return (
    <a ref={ref} className={className} role="link" tabIndex={0}>
      {/* Inner wrapper keeps the three fragments as ONE flex child, so a
          `gap-*` utility on the link can't space the address apart. */}
      <span>
        <span>{site.emailUser}</span>
        <span aria-hidden="true">&#64;</span>
        <span>{site.emailDomain}</span>
      </span>
    </a>
  );
}
