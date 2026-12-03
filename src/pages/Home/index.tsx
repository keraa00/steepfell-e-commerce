import Button from "../../components/ui/Button";
import PagePlaceholder from "../../components/ui/PagePlaceholder";
import Seo from "../../components/ui/Seo";

export default function Home() {
  return (
    <>
      <Seo description="Grit-free French presses, pour over and cold brew gear designed for the trail, the café and home. Find your brewer, dial in your ratio and brew anywhere." />
      <div className="pt-[var(--header-h)]">
        <PagePlaceholder
          eyebrow="ESPRO coffee gear"
          title={
            <>
              Brew <em>anywhere.</em> Be anywhere.
            </>
          }
          intro="Whether you're exploring the mountains, working from a café or relaxing at home, our presses are crafted to move with you."
          phase={2}
        >
          <div className="flex flex-wrap gap-3">
            <Button to="/shop" variant="accent">
              Shop the presses
            </Button>
            <Button to="/brew-lab" variant="outline">
              Open the Brew Lab
            </Button>
          </div>
        </PagePlaceholder>
      </div>
    </>
  );
}
