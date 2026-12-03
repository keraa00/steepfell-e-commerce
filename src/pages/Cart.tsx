import PagePlaceholder from "../components/ui/PagePlaceholder";
import Seo from "../components/ui/Seo";

export default function Cart() {
  return (
    <>
      <Seo title="Cart" description="Review the items in your Steepfell cart." noindex />
      <PagePlaceholder eyebrow="Cart" title="Your cart" intro="The full cart page with quantity controls and order summary." phase={3} />
    </>
  );
}
