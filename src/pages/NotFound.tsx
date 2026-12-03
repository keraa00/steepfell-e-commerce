import Button from "../components/ui/Button";
import Seo from "../components/ui/Seo";

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="We couldn't find that page." noindex />
      <section className="container-page flex min-h-[70dvh] flex-col items-start justify-center gap-6 py-24">
        <p className="eyebrow text-clay-deep">404</p>
        <h1 className="max-w-3xl text-display-xl">
          This trail goes <em>nowhere.</em>
        </h1>
        <p className="max-w-lg text-lead text-muted">The page you were looking for has moved or never existed. Let&rsquo;s get you back to the good stuff.</p>
        <div className="flex flex-wrap gap-3">
          <Button to="/" variant="primary">
            Back to home
          </Button>
          <Button to="/shop" variant="outline">
            Shop all products
          </Button>
        </div>
      </section>
    </>
  );
}
