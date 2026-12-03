import { useParams } from "react-router";
import PagePlaceholder from "../components/ui/PagePlaceholder";
import Seo from "../components/ui/Seo";
import { guideBySlug } from "../data/guides";
import NotFound from "./NotFound";

export default function Guide() {
  const { slug = "" } = useParams();
  const guide = guideBySlug.get(slug);
  if (!guide) return <NotFound />;

  return (
    <>
      <Seo title={guide.title} description={guide.summary} />
      <PagePlaceholder eyebrow={`${guide.totalTime} · ${guide.difficulty}`} title={guide.title} intro={guide.summary} phase={5} />
    </>
  );
}
