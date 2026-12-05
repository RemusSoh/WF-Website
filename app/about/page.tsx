import type { Metadata } from "next";
import Image from "next/image";
import { AboutReveal } from "@/components/AboutReveal";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About Us | WF2 Engineering",
  description:
    "Meet the people behind WF2 Engineering and our shared commitment to precision, safety, quality workmanship and teamwork in Singapore.",
};

export default function AboutPage() {
  return (
    <main className="bg-[#071827] text-white">
      <section aria-labelledby="about-heading" className="px-5 pb-16 pt-36 sm:px-8 lg:pt-44">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <AboutReveal>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#f0a45f]">
              Who We Are
            </p>
            <h1 id="about-heading" className="mt-4 text-5xl font-black leading-[0.98] tracking-normal sm:text-6xl lg:text-7xl">
              About Us.
            </h1>
          </AboutReveal>
          <AboutReveal delay={0.08} className="max-w-2xl space-y-6 text-base leading-8 text-white/70 sm:text-lg">
            <p>
              At WF2 Engineering, we believe that the strength of every project
              begins with the people behind it. Our team is united by a shared
              commitment to precision, safety, quality workmanship and
              professional responsibility.
            </p>
            <p>
              Based in Singapore, we provide construction and engineering support
              across structural, civil, general building, renovation and upgrading
              works. Beyond the worksite, we value teamwork, mutual respect and
              the relationships that bring our people together.
            </p>
          </AboutReveal>
        </div>
      </section>

      <section aria-label="The people of WF2 Engineering" className="px-5 pb-24 sm:px-8">
        <div className={`${styles.gallery} mx-auto max-w-7xl`}>
          <AboutReveal className="overflow-hidden border border-white/10 bg-[#0d2b42] md:row-span-2">
            <Image
              src="/images/about/wf2-team.jpeg"
              alt="WF2 team in company uniforms posing together beneath the company logos"
              width={1443}
              height={1600}
              sizes="(max-width: 767px) 100vw, (max-width: 1343px) 58vw, 730px"
              className="h-auto w-full"
            />
          </AboutReveal>
          <AboutReveal delay={0.08} className="overflow-hidden border border-white/10 bg-[#0d2b42]">
            <Image
              src="/images/about/wf2-team-gathering.jpeg"
              alt="WF2 team members spending time together at a company gathering"
              width={1600}
              height={1200}
              sizes="(max-width: 767px) 100vw, (max-width: 1343px) 42vw, 523px"
              className="h-auto w-full"
            />
          </AboutReveal>
          <AboutReveal delay={0.16} className="overflow-hidden border border-white/10 bg-[#0d2b42]">
            <Image
              src="/images/about/wf2-team-tradition.jpeg"
              alt="WF2 team members taking part in a company tradition together"
              width={1600}
              height={1200}
              sizes="(max-width: 767px) 100vw, (max-width: 1343px) 42vw, 523px"
              className="h-auto w-full"
            />
          </AboutReveal>
        </div>
      </section>
    </main>
  );
}
