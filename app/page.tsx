import { Suspense } from "react";
import { SiteEnd } from "@/components/site-end";
import { StoryBlocks } from "@/components/story-blocks";
import { pageMetadata } from "@/lib/seo";
import { getHomeBlocks, homeIntro } from "@/lib/service-module";

export function generateMetadata() {
  return pageMetadata("Kieferorthopädie Mainz", "/", homeIntro);
}

async function HomeBody() {
  const blocks = await getHomeBlocks();

  return (
    <>
      <StoryBlocks blocks={blocks} />
      <SiteEnd />
    </>
  );
}

export default function Home() {
  return (
    <main>
      <Suspense fallback={null}>
        <HomeBody />
      </Suspense>
    </main>
  );
}
