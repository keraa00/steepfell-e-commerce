import PagePlaceholder from "../components/ui/PagePlaceholder";
import Seo from "../components/ui/Seo";

export default function Wishlist() {
  return (
    <>
      <Seo title="Wishlist" description="Products you've saved for later." noindex />
      <PagePlaceholder eyebrow="Wishlist" title="Saved for later" intro="Products you've hearted, ready to add to your cart." phase={3} />
    </>
  );
}
