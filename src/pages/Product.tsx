import { useParams } from "react-router";
import PagePlaceholder from "../components/ui/PagePlaceholder";
import Seo from "../components/ui/Seo";
import { productBySlug } from "../data/products";
import { formatPrice } from "../lib/format";
import NotFound from "./NotFound";

export default function Product() {
  const { slug = "" } = useParams();
  const product = productBySlug.get(slug);
  if (!product) return <NotFound />;

  return (
    <>
      <Seo title={product.name} description={product.description} />
      <PagePlaceholder eyebrow={formatPrice(product.price)} title={product.name} intro={product.description} phase={3} />
    </>
  );
}
