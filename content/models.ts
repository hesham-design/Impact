export type ModelId = "retainer" | "fractional" | "project";

export interface EngagementModel {
  id: ModelId;
  title: string;
  summary: string;
  horizon: string;
  involvement: string;
  suitedTo: string[];
  howItWorks: string[];
  cta: { label: string; topic: string };
}

export const models: EngagementModel[] = [
  {
    id: "retainer",
    title: "Strategic Advisory Retainers",
    summary: "Ongoing advisory support to boards, owners, CEOs and executive leadership.",
    horizon: "Ongoing",
    involvement: "Trusted senior counterpart",
    suitedTo: [
      "CEOs who want an experienced, independent sounding board",
      "Boards and owners seeking strategic challenge between formal meetings",
      "Leadership teams steering through growth, change or a critical decision",
    ],
    howItWorks: [
      "A regular rhythm of working sessions, agreed around your governance calendar",
      "Access between sessions when an important decision cannot wait",
      "Preparation and review of board and strategy materials where useful",
    ],
    cta: { label: "Request an advisory discussion", topic: "ceo-board" },
  },
  {
    id: "fractional",
    title: "Fractional Executive Leadership",
    summary:
      "Embedded, part-time executive leadership across strategy, transformation and performance improvement.",
    horizon: "Multi-month mandate",
    involvement: "Embedded, part-time",
    suitedTo: [
      "Organisations that need senior strategy or transformation leadership before a permanent hire",
      "Owners and investors who want executive capacity without a full-time cost",
      "Businesses launching a strategy office, transformation office or enterprise PMO",
    ],
    howItWorks: [
      "A defined role, such as fractional Chief Strategy Officer or Chief Transformation Officer",
      "A set time commitment each month, working inside your leadership team",
      "Clear objectives, and a plan to transition the role to a permanent leader",
    ],
    cta: { label: "Explore a fractional mandate", topic: "fractional" },
  },
  {
    id: "project",
    title: "Project-Based Transformation",
    summary: "Defined engagements with clear objectives, governance, milestones and deliverables.",
    horizon: "Defined term",
    involvement: "Milestone-led delivery",
    suitedTo: [
      "A strategy development or refresh",
      "Operating model and organisation redesign",
      "Market entry, feasibility and go-to-market programmes",
    ],
    howItWorks: [
      "A scoped proposal with objectives, deliverables and fees agreed in advance",
      "Joint governance with a named executive sponsor and steering committee",
      "Hands-on support through implementation, not only recommendations",
    ],
    cta: { label: "Request a transformation consultation", topic: "transformation" },
  },
];

export const engagementSteps = [
  { title: "Conversation", text: "A confidential discussion with a senior advisor to understand your situation and what success would look like." },
  { title: "Scoping", text: "Where useful, a short diagnostic to establish the facts and agree the real priorities." },
  { title: "Proposal", text: "A clear proposal: objectives, approach, engagement model, team, timeline and fees." },
  { title: "Mobilisation", text: "Governance, sponsors and working rhythm set up from the first week, so delivery starts quickly." },
];
