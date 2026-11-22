"use client";

import React from "react";

/**
 * Loads the Font Awesome stylesheet without blocking the first paint.
 *
 * The stylesheet starts with media="print" so the browser does not block
 * rendering, then switches to media="all" once it has loaded. The switch must
 * not depend on the load event alone: hydration can start after the stylesheet
 * has already finished loading (common on mobile), and then onLoad never
 * fires and every icon stays invisible. The effect below applies the
 * stylesheet after mount in all cases.
 */
export const ExternalStyles: React.FC = () => {
  const linkRef = React.useRef<HTMLLinkElement>(null);

  React.useEffect(() => {
    linkRef.current?.setAttribute("media", "all");
  }, []);

  return (
    <>
      <link
        ref={linkRef}
        href="/css/all.css"
        rel="stylesheet"
        media="print"
        onLoad={(e) => {
          (e.target as HTMLLinkElement).media = "all";
        }}
      />
      <noscript>
        <link href="/css/all.css" rel="stylesheet" />
      </noscript>
    </>
  );
};

export default ExternalStyles;
