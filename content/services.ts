import type { ModelId } from "./models";

export interface Service {
  slug: string;
  title: string;
  /** One or two sentences for cards and listings. */
  summary: string;
  flagship?: boolean;
  /** Keep seo.title under about 45 characters; " | Impact Advisory" is appended. */
  seo: { title: string; description: string };
  headline: string;
  intro: string;
  challenges: string[];
  approach: { title: string; text: string }[];
  offerings: { title: string; text: string }[];
  callout?: { title: string; text: string };
  /** Optional audience tracks, shown as a three-column section after the challenges. */
  tracks?: { title: string; audience: string; text: string; points: string[]; topic: string }[];
  deliverables: string[];
  outcomes: string[];
  models: ModelId[];
  /** Plain-language scope note shown near the end of the page. */
  scopeNote?: string;
  cta: { label: string; topic: string };
}

export const services: Service[] = [
  {
    slug: "strategy-execution",
    title: "Strategy & Execution",
    flagship: true,
    summary:
      "Set direction, make the hard choices, and build the governance, PMO and performance rhythm that turn plans into delivered results.",
    seo: {
      title: "Strategy Execution Consulting, Saudi & GCC",
      description:
        "Corporate strategy, strategic planning, strategy execution offices, enterprise PMO and OKRs for leadership teams in Saudi Arabia, Bahrain and the GCC.",
    },
    headline: "Turn strategy into results the organisation can see and measure.",
    intro:
      "Most organisations do not lack a strategy. They lack the mechanisms that convert strategic intent into decisions, resources and delivery. We work with leadership teams to set clear direction, then build the execution system that carries it through to results.",
    challenges: [
      "A strategy exists, but few managers can say what it means for their priorities this quarter.",
      "Too many initiatives compete for the same people, capital and management attention.",
      "Progress is reported as activity rather than outcomes, so problems surface late.",
      "Planning, budgeting and performance reviews run as separate, disconnected processes.",
      "Leadership meetings spend more time explaining slippage than making decisions.",
    ],
    approach: [
      { title: "Clarify the choices", text: "Agree where to compete, how to win and, just as important, what to stop doing." },
      { title: "Build the portfolio", text: "Translate strategy into a sequenced set of initiatives sized against real capacity and capital." },
      { title: "Install the execution system", text: "Set up governance, an execution office or PMO, OKRs and a management rhythm that drives decisions." },
      { title: "Run it together", text: "Operate alongside your team until the rhythm holds without us." },
    ],
    offerings: [
      { title: "Corporate strategy development and refresh", text: "A focused strategy built on facts, with explicit choices leadership will stand behind." },
      { title: "Strategic planning and prioritisation", text: "Multi-year and annual plans that link priorities, budgets and accountabilities." },
      { title: "Strategy execution offices", text: "A small, senior unit that coordinates delivery and keeps the strategy on the leadership agenda." },
      { title: "Enterprise PMO and transformation governance", text: "Portfolio, programme and project governance proportionate to your organisation." },
      { title: "OKRs and performance management", text: "Objectives and measures cascaded from the board agenda to functional teams." },
      { title: "Executive dashboards and business intelligence", text: "Decision-ready reporting that shows leaders what needs attention, not everything that moved." },
      { title: "Performance improvement", text: "Targeted programmes to close gaps in revenue, margin, cash or productivity." },
      { title: "Strategic initiative portfolio management", text: "Active management of what starts, continues and stops as conditions change." },
    ],
    deliverables: [
      "Strategy document and a one-page strategy summary for the organisation",
      "Prioritised initiative portfolio with owners, budgets and milestones",
      "Governance charter and execution office or PMO operating model",
      "OKR and KPI framework cascaded to functions",
      "Executive dashboard specification and reporting cadence",
      "Quarterly strategy review process",
    ],
    outcomes: [
      "A leadership team aligned on a short list of priorities",
      "Capital and talent directed to what matters most",
      "Earlier visibility of risk and slippage, and faster decisions",
      "A management rhythm that sustains execution after the engagement ends",
    ],
    models: ["project", "fractional", "retainer"],
    cta: { label: "Discuss strategy and execution", topic: "strategy-execution" },
  },
  {
    slug: "ceo-board-advisory",
    title: "CEO & Board Advisory",
    summary:
      "An independent, senior sounding board for CEOs and boards on the decisions that shape the business, from strategic choices to leadership transitions.",
    seo: {
      title: "CEO & Board Advisory in the GCC",
      description:
        "Confidential strategic advice for CEOs, chairs and boards in Saudi Arabia, Bahrain and the GCC, including fractional Chief Strategy Officer and Chief Transformation Officer roles.",
    },
    headline: "A trusted, independent counterpart for the decisions that matter most.",
    intro:
      "The most consequential decisions are often made with the least independent challenge. We give CEOs, chairs and boards experienced, confidential counsel from advisors who understand the commercial realities, have no internal agenda, and are accountable for the quality of the thinking.",
    challenges: [
      "The CEO carries critical decisions without a peer to test them against.",
      "Board and management are not fully aligned on priorities or risk appetite.",
      "Governance records decisions but does little to improve them.",
      "Critical initiatives drift without consistent senior oversight.",
      "A leadership transition creates uncertainty for the organisation.",
    ],
    approach: [
      { title: "Understand the agenda", text: "Start with the decisions, risks and relationships that matter most to you over the next twelve months." },
      { title: "Set the rhythm", text: "Agree a regular cadence of sessions, plus access when an important decision cannot wait." },
      { title: "Challenge and support", text: "Test assumptions, frame the options and bring a clear view, while leaving the decision with you." },
      { title: "Strengthen governance", text: "Improve how the board and management work together, so better decisions become the norm." },
    ],
    offerings: [
      { title: "CEO strategic sounding board", text: "A confidential, experienced counterpart for the CEO." },
      { title: "Board strategic advisory", text: "Support for chairs and boards on strategy, priorities and performance oversight." },
      { title: "Executive decision support", text: "Structured analysis of major decisions, options and trade-offs." },
      { title: "Governance and accountability", text: "Clear roles, delegations and reporting between board and management." },
      { title: "Board and management alignment", text: "Facilitated sessions that align both on direction, priorities and risk appetite." },
      { title: "Fractional Chief Strategy Officer", text: "Senior strategy leadership embedded part-time in your executive team." },
      { title: "Fractional Chief Transformation Officer", text: "Part-time leadership of a transformation agenda and its governance." },
      { title: "Strategic oversight of critical initiatives", text: "Independent oversight of the programmes the business cannot afford to get wrong." },
      { title: "Leadership transition and organisational readiness", text: "Planning and support for CEO and executive transitions." },
    ],
    deliverables: [
      "Decision briefs with options, trade-offs and recommendations",
      "Board strategy session design and facilitation",
      "Governance and delegation of authority review",
      "Oversight dashboard for critical initiatives",
      "Leadership transition plan",
    ],
    outcomes: [
      "Major decisions that have been properly tested before they are taken",
      "A board and management team aligned on direction",
      "Clear accountability for delivery",
      "Continuity and confidence through leadership change",
    ],
    models: ["retainer", "fractional"],
    scopeNote:
      "Impact acts in an advisory capacity. We do not hold statutory board positions unless separately appointed, and we do not provide regulated investment or financial advice.",
    cta: { label: "Request a CEO or board discussion", topic: "ceo-board" },
  },
  {
    slug: "business-transformation",
    title: "Business Transformation & Organisational Excellence",
    summary:
      "Redesign operating models, structures and decision rights to lift productivity and cost discipline, without cutting the capabilities you will need to grow.",
    seo: {
      title: "Business Transformation Consulting, GCC",
      description:
        "Operating model design, organisation design and restructuring, cost optimisation and transformation governance for organisations in Saudi Arabia, Bahrain and the GCC.",
    },
    headline: "Reshape the organisation for performance, without sacrificing the future.",
    intro:
      "Transformation succeeds when structure, processes, decision rights and people move together. We design and lead transformation programmes that improve productivity and cost discipline while protecting the capabilities the business will need to grow and recover.",
    challenges: [
      "The organisation has grown faster than its structure, and decisions have become slow and unclear.",
      "Costs are rising faster than revenue.",
      "Roles overlap and accountability is blurred between functions.",
      "Earlier restructurings delivered short-term savings but weakened critical capability.",
      "People are tired of change programmes that start strong and fade.",
    ],
    approach: [
      { title: "Diagnose", text: "Establish a fact base on cost, structure, spans of control, processes and how decisions really flow." },
      { title: "Design", text: "Define the target operating model, organisation structure and decision rights." },
      { title: "Mobilise", text: "Set up a transformation office, roadmap and change plan with clear ownership." },
      { title: "Embed", text: "Put accountability, measures and capability-building in place so the change lasts." },
    ],
    offerings: [
      { title: "Enterprise transformation", text: "Design and leadership of organisation-wide change programmes." },
      { title: "Operating model design", text: "How the organisation creates value: structure, processes, governance and capabilities." },
      { title: "Organisation design and restructuring", text: "Structures, roles and sizing built around strategy and workload." },
      { title: "Cost optimisation", text: "Sustainable cost reduction based on value, not across-the-board cuts." },
      { title: "Productivity improvement", text: "Better output from existing people, assets and processes." },
      { title: "Decision rights and authority matrices", text: "Clear delegation of authority, so decisions are made at the right level." },
      { title: "Organisational effectiveness", text: "Removing the friction between functions that slows the business down." },
      { title: "Transformation governance", text: "A transformation office that tracks benefits, not just milestones." },
      { title: "Performance accountability", text: "Measures and reviews that hold leaders to the outcomes they own." },
    ],
    callout: {
      title: "Restructuring with recovery in mind",
      text: "Cost reduction that removes critical skills, customer relationships or institutional knowledge often costs more than it saves. Before deciding what to change, we identify the capabilities that must be protected for the business to grow again.",
    },
    deliverables: [
      "Diagnostic baseline of cost, structure and performance",
      "Target operating model",
      "Organisation structure and sizing",
      "Delegation of authority matrix",
      "Transformation roadmap and business case",
      "Transformation office set-up",
      "Change management and communication plan",
    ],
    outcomes: [
      "A clearer, leaner structure aligned to strategy",
      "Faster decisions with explicit accountability",
      "A sustainable cost base",
      "Critical capabilities protected for future growth",
    ],
    models: ["project", "fractional"],
    cta: { label: "Request a transformation consultation", topic: "transformation" },
  },
  {
    slug: "market-entry-growth",
    title: "Market Entry & Growth",
    summary:
      "Commercial strategy and execution support for companies entering Saudi Arabia and expanding across the GCC.",
    seo: {
      title: "Saudi Market Entry & GCC Expansion",
      description:
        "Saudi Arabia market entry strategy, GCC expansion, feasibility studies, partnerships and go-to-market execution for international and regional companies.",
    },
    headline: "Enter Saudi Arabia and the GCC with a strategy built for how the market really works.",
    intro:
      "Saudi Arabia and the wider GCC offer significant opportunity, in a business environment that rewards local understanding, the right partners and patient execution. We help international and regional companies decide where and how to enter, then build the commercial and operating foundations to grow.",
    challenges: [
      "Uncertainty about the real size of the opportunity and how well the offer fits local demand.",
      "Choosing between a direct presence, a distributor, a joint venture or an acquisition.",
      "Finding partners, and assessing whether they are the right ones.",
      "Adapting pricing, channels and the commercial model to local buying behaviour.",
      "Turning an entry decision into an operating business with the right people and processes.",
    ],
    approach: [
      { title: "Assess", text: "Size the opportunity, map the competition and test fit with the market." },
      { title: "Decide", text: "Select the market, entry model and partners on evidence, with a clear business case." },
      { title: "Build", text: "Design the commercial and operating model and the establishment plan." },
      { title: "Accelerate", text: "Support go-to-market execution and early growth until the business stands on its own." },
    ],
    offerings: [
      { title: "Saudi market entry", text: "Entry strategy and execution support for the Kingdom." },
      { title: "GCC market expansion", text: "Prioritising and sequencing expansion across GCC markets." },
      { title: "Market feasibility", text: "Evidence-based assessment of demand, competition and economics." },
      { title: "Entry strategy", text: "Choosing the entry model and the investment it requires." },
      { title: "Commercial and operating model development", text: "Channels, pricing, organisation and processes for the new market." },
      { title: "Strategic partnerships", text: "Identifying, assessing and structuring the right partnerships." },
      { title: "Go-to-market execution", text: "Launch planning and hands-on support through the first phase." },
      { title: "Growth acceleration", text: "Unlocking the next phase of growth for established businesses." },
      { title: "Business establishment readiness", text: "Making sure people, processes and governance are ready on day one." },
    ],
    deliverables: [
      "Market feasibility assessment",
      "Entry strategy and business case",
      "Partner long-list and assessment",
      "Commercial and operating model",
      "Go-to-market plan",
      "Establishment and first-100-days plan",
    ],
    outcomes: [
      "A confident, evidence-based entry decision",
      "Partners chosen on fit and capability",
      "A faster, lower-risk path to revenue",
      "Operating foundations built to scale",
    ],
    models: ["project", "fractional", "retainer"],
    scopeNote:
      "Impact provides strategic and commercial advisory. Where legal, licensing, tax or immigration services are required, we work alongside qualified specialist firms rather than providing these services ourselves.",
    cta: { label: "Discuss GCC market entry", topic: "market-entry" },
  },
  {
    slug: "leadership-culture-performance",
    title: "Leadership, Culture & Performance",
    summary:
      "Align leadership teams, shape culture and build accountability, so strategy is carried by people, not just by plans.",
    seo: {
      title: "Leadership & Culture Advisory, GCC",
      description:
        "Executive coaching, leadership team alignment, culture transformation, engagement and change management for organisations in Bahrain, Saudi Arabia and the GCC.",
    },
    headline: "Build leadership teams and cultures that deliver the strategy.",
    intro:
      "Strategy is carried out by people. We work with leaders and their teams to build the alignment, behaviours and accountability that make performance sustainable. Our work is anchored in your business agenda, not in a catalogue of training courses.",
    challenges: [
      "The leadership team agrees in the meeting room but not in action.",
      "The culture rewards activity and loyalty more than results.",
      "Engagement is low in parts of the business that matter most.",
      "Important changes meet quiet resistance and stall.",
      "Leaders promoted for technical strength now need to lead at scale.",
    ],
    approach: [
      { title: "Understand", text: "Use engagement, culture and leadership diagnostics to see what is really happening." },
      { title: "Align", text: "Bring the leadership team together on purpose, priorities and ways of working." },
      { title: "Develop", text: "Coach leaders individually and as a team, building on their strengths." },
      { title: "Sustain", text: "Put accountability mechanisms and reinforcement in place so new behaviours last." },
    ],
    offerings: [
      { title: "Executive coaching and advisory", text: "One-to-one coaching for CEOs and senior leaders, tied to business goals." },
      { title: "Leadership team alignment", text: "Facilitated work that turns a group of executives into a leadership team." },
      { title: "Culture transformation", text: "Defining and embedding the culture the strategy requires." },
      { title: "Employee engagement", text: "Measuring engagement and acting on what drives it." },
      { title: "Leadership effectiveness", text: "Strengthening how leaders set direction, decide and develop others." },
      { title: "Strengths-based development", text: "Helping individuals and teams perform by building on their natural talents. See Strengths-Based Coaching & Culture." },
      { title: "Change management", text: "Structured support so people adopt change rather than endure it." },
      { title: "Organisational accountability", text: "Clear expectations and consequences, applied consistently." },
    ],
    deliverables: [
      "Culture and engagement diagnostic",
      "Leadership team charter",
      "Coaching programme for senior leaders",
      "Change management plan",
      "Accountability framework",
    ],
    outcomes: [
      "A cohesive leadership team that acts on shared priorities",
      "A culture aligned with the strategy",
      "Higher engagement where it matters most",
      "Change adopted faster and more completely",
    ],
    models: ["retainer", "project"],
    cta: { label: "Discuss leadership and culture", topic: "leadership-culture" },
  },
  {
    slug: "strengths-based-coaching-culture",
    title: "Strengths-Based Coaching & Culture",
    summary:
      "Executive strengths coaching, strengths-based organisational culture, and strengths programmes for universities and schools.",
    seo: {
      title: "Strengths-Based Coaching & Culture, GCC",
      description:
        "Strengths-based executive coaching, leadership team development, strengths-based culture and campus strengths programmes for organisations and educational institutions in Bahrain, Saudi Arabia and Egypt.",
    },
    headline: "Build performance on what your people do best.",
    intro:
      "People and teams perform at their best when they understand and use their natural talents. We help executives, organisations and educational institutions identify those strengths and apply them deliberately: in how leaders lead, how teams work together and how students prepare for their futures.",
    challenges: [
      "Leaders spend more energy fixing weaknesses than building on what already works.",
      "Executive teams are strong individually but do not yet perform as a team.",
      "Development programmes are generic, so little of what is learned is applied on the job.",
      "Managers lack a shared language for conversations about performance and potential.",
      "Students graduate with qualifications but limited insight into where they will thrive.",
    ],
    tracks: [
      {
        title: "Executive Strengths Coaching",
        audience: "CEOs, executives and leadership teams",
        text: "One-to-one and team coaching that helps senior leaders understand how they lead best, and how to complement one another.",
        points: [
          "Individual strengths discovery and in-depth debrief",
          "Executive coaching linked to business priorities",
          "Leadership team strengths mapping and partnership",
          "Support through role transitions and new appointments",
        ],
        topic: "strengths",
      },
      {
        title: "Strengths-Based Culture",
        audience: "Organisations and their managers",
        text: "Embedding a strengths-based approach in how the organisation manages, develops and engages its people.",
        points: [
          "Team strengths mapping and team effectiveness sessions",
          "Manager capability in strengths-based conversations",
          "Strengths built into performance, onboarding and talent processes",
          "Engagement measurement and action planning",
        ],
        topic: "strengths",
      },
      {
        title: "Strengths-Based Education",
        audience: "Universities, colleges and schools",
        text: "Helping educational institutions use strengths to support student success, wellbeing and career readiness.",
        points: [
          "Student strengths discovery programmes",
          "Capability building for faculty, advisors and career services",
          "Strengths-based career readiness and transition support",
          "Strengths-based leadership for institutional teams",
        ],
        topic: "strengths",
      },
    ],
    approach: [
      { title: "Discover", text: "Identify the natural talents of individuals and teams through a structured strengths assessment." },
      { title: "Understand", text: "Debrief results in depth, so people see how their strengths show up in their work and relationships." },
      { title: "Apply", text: "Connect strengths to real goals: leadership priorities, team performance, or study and career choices." },
      { title: "Embed", text: "Build strengths into everyday practices so the approach lasts beyond a single workshop." },
    ],
    offerings: [
      { title: "Executive strengths coaching", text: "Confidential one-to-one coaching for senior leaders." },
      { title: "Leadership team strengths sessions", text: "Facilitated work that helps executives understand and complement one another." },
      { title: "Team strengths mapping", text: "A clear view of a team's collective talents, gaps and partnership opportunities." },
      { title: "Strengths-based manager development", text: "Equipping managers to coach their people using a shared strengths language." },
      { title: "Strengths-based culture design", text: "Embedding strengths in performance, onboarding and talent practices." },
      { title: "Student strengths programmes", text: "Strengths discovery and application for students, at scale or in cohorts." },
      { title: "Faculty and advisor capability", text: "Preparing educators and advisors to support students through a strengths lens." },
      { title: "Career readiness programmes", text: "Helping students connect their strengths to study, work and career decisions." },
    ],
    deliverables: [
      "Individual strengths reports and coaching debriefs",
      "Team strengths maps",
      "Leadership team charter built around complementary strengths",
      "Manager toolkit for strengths-based conversations",
      "Programme design for student strengths initiatives",
      "Impact review against agreed objectives",
    ],
    outcomes: [
      "Leaders who know how they lead best, and lead more deliberately",
      "Teams that understand and rely on each other's strengths",
      "A shared, positive language for performance and development",
      "Students who make better-informed choices about their futures",
    ],
    models: ["retainer", "project"],
    scopeNote:
      "Strengths coaching and education programmes are developmental, not clinical or psychological services. Where a third-party assessment is used, its terms and trademarks belong to its owner.",
    cta: { label: "Discuss a strengths programme", topic: "strengths" },
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
