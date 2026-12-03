import { Link } from "react-router";
import PagePlaceholder from "../components/ui/PagePlaceholder";
import Seo from "../components/ui/Seo";
import { products } from "../data/products";

export default function Shop() {
  return (
    <>
      <Seo title="Shop" description="Shop Steepfell French presses, pour over kits, cold brew gear and accessories." />
      <PagePlaceholder
        eyebrow="Shop"
        title="All products"
        intro="Filters, sorting, search and the animated grid come next. For now, every product page is reachable from here."
        phase={3}
      >
        <ul className="grid gap-1 sm:grid-cols-2">
          {products.map((p) => (
            <li key={p.id}>
              <Link to={`/product/${p.slug}`} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                {p.name}
              </Link>
            </li>
          ))}
        </ul>
      </PagePlaceholder>
    </>
  );
}
