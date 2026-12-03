import PagePlaceholder from "../components/ui/PagePlaceholder";
import Seo from "../components/ui/Seo";

export default function Checkout() {
  return (
    <>
      <Seo title="Checkout" description="Demo checkout. No payment is taken." noindex />
      <PagePlaceholder
        eyebrow="Checkout"
        title="Checkout"
        intro="Demo store: no payment is taken. Shipping form, delivery options and a mock order confirmation."
        phase={3}
      />
    </>
  );
}
