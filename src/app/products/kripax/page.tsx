import SiteFooter from "@/components/footer/SiteFooter";
import ReviewDemo from "@/components/demos/ReviewDemo";
import FeatureWalkthrough, { type WalkItem } from "@/components/products/kripax/FeatureWalkthrough";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Section from "@/components/ui/Section";
import StatusDot from "@/components/ui/StatusDot";
import TextLink from "@/components/ui/TextLink";
import { pageMetadata } from "@/lib/pageMetadata";
import { routes } from "@/lib/site";

export const metadata = pageMetadata(
  "KripaX",
  "KripaX by Inframiq tailors your résumé to each job and shows you every change. In public beta, free to start.",
  "/products/kripax",
);

// KripaX, kept short: the working review card and Try KripaX in the first
// screen, five features with their screenshots, and the closing line. All
// copy is from the live KripaX landing page (spec §11a); the images are
// captures of its public, signed-out page.

const FEATURES: WalkItem[] = [
  {
    id: "terms",
    title: "Paste the job",
    body: "We pull out the tools, methods and phrases an applicant tracking system is likely to screen for, and which ones your résumé is missing.",
    image: {
      src: "/products/kripax/terms.webp",
      width: 736,
      height: 200,
      alt: "A job post line with its terms picked out: Kubernetes and roadmap prioritisation marked missing, Python marked present.",
    },
  },
  {
    id: "honest",
    title: "Strict about facts",
    body: "Every rewrite is checked for numbers you didn't write, endings you never gave, and stock phrasing. Anything that fails reaches you switched off, with the reason. No check catches everything, so read what you keep.",
    image: {
      src: "/products/kripax/honest.webp",
      width: 1162,
      height: 663,
      alt: "An AI rewrite with three flags: a number you didn't write, a reason you never gave, and stock phrasing. Flagged points start switched off.",
    },
  },
  {
    id: "numbers",
    title: "Real numbers, from you",
    body: "For each bullet without a number, KripaX asks the question a recruiter would. You add the number you actually know.",
    image: {
      src: "/products/kripax/numbers.webp",
      width: 950,
      height: 418,
      alt: "Add numbers: a bullet about reporting tools, the question 'How many people used them each week?', and the answer typed in.",
    },
  },
  {
    id: "interview",
    title: "Interview questions for this job",
    body: "Grounded in the posting and your own résumé, including the gaps, so you're not caught out by the obvious follow-up.",
    image: {
      src: "/products/kripax/interview.webp",
      width: 842,
      height: 328,
      alt: "Interview prep from your gaps: a question about moving a deploy pipeline onto Kubernetes, bridging from CI/CD experience.",
    },
  },
  {
    id: "pdf",
    title: "Export and apply",
    body: "One click to a clean PDF whose text reads in order when software extracts it, saved against the job, so each application keeps its own version.",
    image: {
      src: "/products/kripax/pdf.webp",
      width: 736,
      height: 252,
      alt: "A résumé PDF, saved to this job.",
    },
  },
];

export default function KripaxPage() {
  return (
    <main id="main" className="min-h-screen bg-paper">
      <Section tone="paper" aria-label="KripaX">
        <div className="frame grid grid-cols-1 gap-12 pb-20 pt-[calc(var(--nav-h)+48px)] md:pb-28 lg:grid-cols-12 lg:items-center lg:gap-6 lg:pt-[calc(var(--nav-h)+72px)]">
          <div className="lg:col-span-5 lg:pr-8">
            <StatusDot state="live" label="Beta · Free to start" className="text-ink" />
            <h1 className="t-display-lg mt-6 max-w-[15ch] text-ink">Tailored to every job. True to you.</h1>
            <p className="t-lede mt-6 max-w-[44ch] text-graphite">
              Paste a job description. KripaX rewrites your résumé in the job&rsquo;s own language, shows your match score rising with every change
              you accept, and holds back new numbers and new skills until you confirm them.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href={routes.kripax} external>
                Try KripaX
              </Button>
              <span className="t-eyebrow text-mute">No card needed · You approve every change</span>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ReviewDemo className="mx-auto max-w-[640px]" />
          </div>
        </div>
      </Section>

      <Section tone="white" aria-labelledby="kx-how">
        <div className="frame py-[clamp(88px,10vw,152px)]">
          <div className="mb-12 flex flex-col gap-5 md:mb-16 md:flex-row md:items-end md:justify-between">
            <Eyebrow>How it works</Eyebrow>
            <h2 id="kx-how" className="t-display-lg max-w-[18ch] text-ink md:text-right">
              From job post to tailored PDF in minutes.
            </h2>
          </div>
          <FeatureWalkthrough items={FEATURES} caption="From the KripaX landing page" />
        </div>
      </Section>

      <Section tone="paper-2" aria-labelledby="kx-close">
        <div className="frame flex flex-col gap-8 py-[clamp(80px,9vw,136px)] lg:flex-row lg:items-end lg:justify-between">
          <h2 id="kx-close" className="t-display-lg max-w-[16ch] text-ink">
            Your next application, tailored properly.
          </h2>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button href={routes.kripax} external>
              Try KripaX
            </Button>
            <TextLink href={routes.products} className="text-ink">
              All products
            </TextLink>
          </div>
        </div>
      </Section>
      <SiteFooter />
    </main>
  );
}
