// The example review on the KripaX landing page (kripax.inframiq.com), as
// data: the same role, base score, job terms and three rewrites, so the
// coded card on this site opens exactly where the live one does (69, "+11
// with your picks"). Pure: drives ReviewDemo and its tests.

export interface ReviewRewrite {
  id: "roadmap" | "cicd" | "kubernetes";
  kind: "reworded" | "adds-term";
  points: number;
  /** The job term this rewrite covers. Appears verbatim in `after`. */
  term: string;
  after: string;
  before: string;
  defaultOn: boolean;
  warning?: string;
}

export type ReviewSelection = Record<ReviewRewrite["id"], boolean>;

export const REVIEW_ROLE = "Senior Backend Engineer";
export const REVIEW_BASE_SCORE = 58;

export const reviewRewrites: readonly ReviewRewrite[] = [
  {
    id: "roadmap",
    kind: "reworded",
    points: 6,
    term: "roadmap prioritisation",
    after: "Partnered with product on roadmap prioritisation for quarterly engineering plans",
    before: "Worked with the product team to plan quarterly engineering priorities",
    defaultOn: true,
  },
  {
    id: "cicd",
    kind: "reworded",
    points: 5,
    term: "CI/CD pipelines",
    after: "Automated releases with CI/CD pipelines, cutting release time from 2 hours to 15 minutes",
    before: "Set up automated deployment pipelines that cut release time from 2 hours to 15 minutes",
    defaultOn: true,
  },
  {
    id: "kubernetes",
    kind: "adds-term",
    points: 7,
    term: "Kubernetes",
    after: "Migrated services onto Kubernetes for the new cluster",
    before: "Moved our services onto the new cluster",
    defaultOn: false,
    warning: "Kubernetes isn't on your résumé. Switch this on only if it's true.",
  },
];

export function defaultSelection(): ReviewSelection {
  return Object.fromEntries(reviewRewrites.map((r) => [r.id, r.defaultOn])) as ReviewSelection;
}

export function reviewScore(on: ReviewSelection): number {
  return reviewRewrites.reduce((score, r) => (on[r.id] ? score + r.points : score), REVIEW_BASE_SCORE);
}

export function coveredTerms(on: ReviewSelection): string[] {
  return reviewRewrites.filter((r) => on[r.id]).map((r) => r.term);
}
