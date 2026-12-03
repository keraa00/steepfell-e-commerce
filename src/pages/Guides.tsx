import { Link } from "react-router";
import PagePlaceholder from "../components/ui/PagePlaceholder";
import Seo from "../components/ui/Seo";
import { guides } from "../data/guides";

export default function Guides() {
  return (
    <>
      <Seo title="Brew guides" description="Step-by-step brew guides for French press, pour over, cold brew and coffee on the trail." />
      <PagePlaceholder eyebrow="Brew guides" title="Learn the pour" intro="Step-by-step guides with built-in timers." phase={5}>
        <ul>
          {guides.map((g) => (
            <li key={g.slug}>
              <Link to={`/guides/${g.slug}`} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                {g.title}
              </Link>
            </li>
          ))}
        </ul>
      </PagePlaceholder>
    </>
  );
}
