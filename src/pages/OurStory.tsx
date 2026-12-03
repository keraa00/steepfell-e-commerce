import PagePlaceholder from "../components/ui/PagePlaceholder";
import Seo from "../components/ui/Seo";

export default function OurStory() {
  return (
    <>
      <Seo title="Our story" description="Why Steepfell makes coffee gear for real life: on the trail, at the café and at home." />
      <PagePlaceholder
        eyebrow="Our story"
        title={
          <>
            Coffee made for your life <em>on the go.</em>
          </>
        }
        intro="We understand coffee is a big part of your busy, active life. That's why we make gear that brings great coffee wherever life takes you."
        phase={5}
      />
    </>
  );
}
