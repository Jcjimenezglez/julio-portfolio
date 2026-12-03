import { WoxoChart } from "@/components/woxo-chart";
import { profile } from "@/lib/site-content";

export function Hero() {
  return (
    <section id="top" className="container grid grid-cols-[minmax(0,1fr)] gap-14 pb-20 pt-16 md:pb-28 md:pt-24 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-6">
        <h1>
          <span className="block">Product Designer /</span>
          <span className="block">Design Engineer</span>
        </h1>
        <p className="mt-6 max-w-[30rem] text-[1.25rem] leading-snug">
          I&rsquo;m {profile.fullName}, in Miami. I design web and mobile products for fintech, SaaS,
          and AI, and I build them with AI tools.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href="#work" className="btn">
            See my work
          </a>
          <a href={profile.resumePath} download className="link">
            Download resume
          </a>
          <a href={`mailto:${profile.email}`} className="link">
            Email me
          </a>
        </div>
      </div>
      <div className="lg:col-span-5 lg:col-start-8">
        <WoxoChart />
      </div>
    </section>
  );
}
