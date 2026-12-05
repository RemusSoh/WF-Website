import Image from "next/image";
import { AboutReveal } from "./AboutReveal";

export function AwardPresentation() {
  return (
    <div className="mt-16 border-t border-white/10 pt-16 sm:mt-20 sm:pt-20">
      <article aria-labelledby="award-presentation-heading" className="grid items-center gap-10 md:grid-cols-[0.4fr_0.6fr] lg:gap-16">
        <AboutReveal className="w-full max-w-[480px] overflow-hidden border border-white/10 bg-[#0b2235]">
          <Image
            src="/images/awards/wf2-award-presentation.jpeg"
            alt="An award being presented to a WF2 team member on behalf of the company"
            width={1536}
            height={2048}
            sizes="(max-width: 519px) calc(100vw - 42px), (max-width: 767px) 480px, (max-width: 1343px) 40vw, 480px"
            className="h-auto w-full"
          />
        </AboutReveal>
        <AboutReveal delay={0.08} className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#f0a45f]">
            A Moment of Recognition
          </p>
          <h3 id="award-presentation-heading" className="mt-4 text-3xl font-black leading-tight tracking-normal sm:text-4xl lg:text-5xl">
            Celebrating Our Achievements.
          </h3>
          <div className="mt-6 space-y-5 text-base leading-8 text-white/68 sm:text-lg">
            <p>
              A proud moment for WF2 Engineering as a member of our team accepts
              an award on behalf of the company.
            </p>
            <p>
              This recognition reflects the collective dedication, professionalism
              and commitment of the people behind our work.
            </p>
          </div>
        </AboutReveal>
      </article>
    </div>
  );
}
