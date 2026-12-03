import { AboutStrip, SiteFooter } from "@/components/about-strip";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { WorkGallery } from "@/components/work-gallery";

export function HomeContent({ initialSlug }: { initialSlug?: string }) {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <WorkGallery initialSlug={initialSlug} />
        <AboutStrip />
      </main>
      <SiteFooter />
    </>
  );
}

export default function Home() {
  return <HomeContent />;
}
