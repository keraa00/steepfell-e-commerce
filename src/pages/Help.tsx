import PagePlaceholder from "../components/ui/PagePlaceholder";
import Seo from "../components/ui/Seo";

const sections = [
  { id: "shipping", title: "Shipping & returns" },
  { id: "guarantee", title: "Our guarantee" },
  { id: "faq", title: "FAQ" },
  { id: "contact", title: "Contact" },
  { id: "terms", title: "Terms & privacy" },
];

export default function Help() {
  return (
    <>
      <Seo title="Help" description="Shipping, returns, our guarantee, FAQ and how to reach us." />
      <PagePlaceholder eyebrow="Help" title="How can we help?" intro="Shipping, returns, guarantee, FAQ and contact details." phase={5}>
        <ul>
          {sections.map((s) => (
            <li key={s.id} id={s.id} className="scroll-mt-[calc(var(--header-h)+1rem)]">
              {s.title}
            </li>
          ))}
        </ul>
      </PagePlaceholder>
    </>
  );
}
