import { isRouteErrorResponse, useRouteError } from "react-router";
import { buttonClasses } from "../lib/button-styles";

/**
 * Last-resort error screen (a crash in the layout itself). Uses plain links,
 * since the router context may be unusable here.
 */
export default function RouteError() {
  const error = useRouteError();
  const message = isRouteErrorResponse(error) ? `${error.status} ${error.statusText}` : "Something went wrong.";

  return (
    <main className="container-page flex min-h-dvh flex-col items-start justify-center gap-6 py-24">
      <title>Something went wrong | Steepfell</title>
      <p className="eyebrow text-clay-deep">Unexpected error</p>
      <h1 className="text-display-xl">
        That didn&rsquo;t <em>brew</em> right.
      </h1>
      <p className="max-w-lg text-lead text-muted">{message} Try reloading the page, or head back home.</p>
      <div className="flex flex-wrap gap-3">
        <a href="/" className={buttonClasses("primary")}>
          Back to home
        </a>
        <button type="button" onClick={() => window.location.reload()} className={buttonClasses("outline")}>
          Reload
        </button>
      </div>
    </main>
  );
}
