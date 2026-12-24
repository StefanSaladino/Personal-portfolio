import CaseStudy, { type CaseStudyData } from "../CaseStudy";
import type { Metadata } from "next";

// Draft for review: kept out of search results, the sitemap and the case study list until approved.
export const metadata: Metadata = { title: "Boomer OS Case Study", description: "Public-safe design case study for Boomer OS, the private operations platform Stefan Saladino is building for Boomer Automation.", alternates: { canonical: "/work/boomer-os" }, robots: { index: false, follow: false } };

const data: CaseStudyData = {
  index: "05",
  theme: "os",
  kicker: "Internal operations platform · In development",
  title: "Boomer",
  accent: "OS",
  thesis: "The operating system I’m building to run Boomer Automation, from first lead to final invoice.",
  intro: "Boomer OS brings clients, projects, hours, invoicing, team messaging, documents, website monitoring and business reporting into one internal app for a small founding team. The repository is private and the app runs on test data while it’s built, so this page covers how it’s designed rather than what’s inside it.",
  role: "Founder · Product owner · Full-stack developer",
  scope: "Roadmap, specifications, data modelling, authorization, security testing and delivery",
  stack: ["React", "TypeScript", "Vite", "Supabase", "PostgreSQL"],
  systemTitle: "Every screen goes through the same boundary.",
  challengeTitle: "A small agency runs on too many tools.",
  approachTitle: "Build in phases, and keep the rules in the database.",
  outcomeTitle: "Seven phases accepted, real data still waiting.",
  challenge: "Leads, hours, invoices and client conversations each lived somewhere different, so nobody could see a client’s whole picture at once. Putting them in one system meant handling client records, billable time and money together, where a mistake in who can see what costs far more than a broken screen.",
  approach: "I split the build into numbered phases. Each one starts from a written contract, ends with automated checks and a review, and needs my sign-off before the next begins. Every permission is a named capability, granted across the company or for a single client, and the database enforces it with row-level security, so the interface can’t show what the database won’t return.",
  decisions: [
    { title: "History is never rewritten.", body: "Issued invoices keep their numbers for good, a change to an agreement adds a new version, and mistakes are fixed with credit notes, voids or reversals that keep their reason on record. A project’s original due date never changes, and every later date records why it moved." },
    { title: "Nothing leaves the app without a decision.", body: "Invoice emails, push notifications, checks against real websites and connections to outside services all start switched off. Approving a send only records the request, and turning sending on is its own decision." },
    { title: "Monitoring that doesn’t raise false alarms.", body: "Website checks run in an isolated runner that can only reach approved sites. An outage needs several failures in a row, a check the app itself held back shows as unknown rather than down, and trend comparisons stay hidden when either period has too little data to mean anything." },
    { title: "Security is tested from the outside in.", body: "Before any real client data goes in, a hardening phase calls the app’s database functions as a set of restricted users, like a disabled account or someone from another organization, and checks that nothing leaks or changes. Repeated requests, removed access, browser security headers, rate limits and the background workers each have their own tests." },
    { title: "Built for well beyond our size.", body: "I test against hundreds of synthetic clients. When the client health view took about eight seconds at that scale, loading it a page at a time brought each page under a tenth of a second." },
  ],
  outcome: "Client management, project delivery, invoicing, team collaboration, website monitoring, search reporting and business analytics are built and accepted on test data. The current phase hardens security, and hosting, real integrations and outside reviews each wait on their own approval before real client data goes in.",
  nodes: ["Web app", "API layer", "Capability check", "Row-level security", "PostgreSQL"],
  principles: [{ value: "Phased", label: "contracts with sign-off" }, { value: "Database", label: "enforced permissions" }, { value: "1,000+", label: "database tests in CI" }, { value: "Private", label: "repository" }],
  nextHref: "/#software",
  nextLabel: "Return to software projects",
};

export default function Page() { return <CaseStudy data={data} />; }
