import {
  Activity,
  BrainCircuit,
  Cpu,
  Gauge,
  LineChart,
  Megaphone,
  Network,
  Radar,
  Rocket,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  Target,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import caseCommerceImg from "@/assets/images/case_commerce_1797419974410.jpg";
import caseHealthImg from "@/assets/images/case_health_1797419973718.jpg";
import caseSaasImg from "@/assets/images/case_saas_1797419975126.jpg";

/** All homepage copy and card data lives here. Edit this file to change the site's content. */

export type Accent = "cyan" | "blue" | "violet";

export const brand = {
  name: "D4S",
  tagline: "AI-powered SEO & digital marketing",
  email: "hello@d4s.agency",
  phone: "+1 (555) 014-2040",
  location: "Remote-first · Serving clients worldwide",
};

export const navLinks = [
  { id: "services", label: "Services" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "process", label: "Process" },
  { id: "pricing", label: "Pricing" },
  { id: "faq", label: "FAQ" },
] as const;

export interface Stat {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  note: string;
  accent: Accent;
}

export const stats: Stat[] = [
  {
    value: 312,
    suffix: "%",
    label: "Average organic traffic lift",
    note: "Across 12-month engagements",
    accent: "cyan",
  },
  {
    value: 18400,
    suffix: "+",
    label: "Page-one keywords won",
    note: "Tracked across client portfolios",
    accent: "blue",
  },
  {
    value: 48,
    prefix: "$",
    suffix: "M",
    label: "Revenue attributed to search",
    note: "Measured in client analytics",
    accent: "violet",
  },
  {
    value: 97,
    suffix: "%",
    label: "Client retention rate",
    note: "Year over year",
    accent: "cyan",
  },
];

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  points: string[];
  accent: Accent;
  /** How much room the card takes in the services grid. */
  size: "wide" | "half" | "normal";
  /** Small illustration shown on wide cards. */
  visual?: "vitals" | "answer";
}

export const services: Service[] = [
  {
    icon: Cpu,
    title: "Technical SEO Engineering",
    description:
      "Crawl, render and index diagnostics that remove every barrier between your site and search engines.",
    points: ["Core Web Vitals tuning", "Schema & site architecture", "Log-file crawl analysis"],
    accent: "cyan",
    size: "wide",
    visual: "vitals",
  },
  {
    icon: BrainCircuit,
    title: "AI Content Engine",
    description:
      "Editor-led content, accelerated by models trained on your brand voice and your market's search intent.",
    points: ["Topic cluster mapping", "Expert-reviewed drafts", "Continuous content refresh"],
    accent: "violet",
    size: "normal",
  },
  {
    icon: Radar,
    title: "Predictive Keyword Intelligence",
    description:
      "Forecast demand before it peaks and claim the queries your competitors have not noticed yet.",
    points: ["Demand forecasting", "Intent classification", "Competitor gap radar"],
    accent: "blue",
    size: "normal",
  },
  {
    icon: Sparkles,
    title: "AI Search Optimization",
    description:
      "Earn citations in AI answers and overviews, so your brand is named wherever people ask questions.",
    points: ["Answer-engine visibility", "Entity & knowledge graph work", "AI citation tracking"],
    accent: "cyan",
    size: "wide",
    visual: "answer",
  },
  {
    icon: Network,
    title: "Authority & Digital PR",
    description:
      "Data-led stories and partnerships that earn links from publications your buyers already trust.",
    points: ["Editorial link earning", "Original data studies", "Brand mention reclamation"],
    accent: "blue",
    size: "half",
  },
  {
    icon: Megaphone,
    title: "Performance Media & CRO",
    description:
      "Paid search, paid social and conversion testing tuned by the same signals that power your SEO.",
    points: ["Search & social campaigns", "Landing page experiments", "Full-funnel attribution"],
    accent: "violet",
    size: "half",
  },
];

export const aboutPoints = [
  {
    icon: ScanSearch,
    title: "Signal over noise",
    text: "Our models read millions of search signals a day and surface the handful that move revenue.",
  },
  {
    icon: ShieldCheck,
    title: "Human-led, always",
    text: "Strategists and editors make every call. AI does the heavy lifting, never the thinking.",
  },
  {
    icon: Activity,
    title: "Transparent by default",
    text: "A live dashboard shows what we shipped, what it changed and what comes next.",
  },
];

export const aboutMeters = [
  { label: "Search signals analysed daily", value: 92, display: "4.2M" },
  { label: "Recommendations shipped within a sprint", value: 84, display: "84%" },
  { label: "Forecast accuracy on traffic models", value: 91, display: "91%" },
];

export interface CaseStudy {
  client: string;
  industry: string;
  summary: string;
  metrics: { value: number; prefix?: string; suffix?: string; decimals?: number; label: string }[];
  trend: number[];
  tags: string[];
  accent: Accent;
  image: string;
  imageAlt: string;
}

export const caseStudies: CaseStudy[] = [
  {
    client: "Lumen Health",
    industry: "Digital healthcare",
    summary:
      "Rebuilt site architecture and launched 140 clinician-reviewed topic hubs to own high-intent care queries.",
    metrics: [
      { value: 428, suffix: "%", label: "Organic sessions" },
      { value: 3.6, suffix: "x", decimals: 1, label: "Booked consultations" },
    ],
    trend: [8, 10, 9, 14, 18, 17, 26, 31, 38, 52, 61, 78],
    tags: ["Technical SEO", "Content engine"],
    accent: "cyan",
    image: caseHealthImg,
    imageAlt:
      "Glowing figure made of connected points with a heartbeat line and floating medical data panels",
  },
  {
    client: "Northwind Commerce",
    industry: "E-commerce",
    summary:
      "Predictive keyword models guided a category overhaul across 12,000 products before peak season.",
    metrics: [
      { value: 2.9, prefix: "$", suffix: "M", decimals: 1, label: "Added organic revenue" },
      { value: 1240, suffix: "+", label: "Top-3 rankings" },
    ],
    trend: [12, 13, 15, 14, 19, 24, 23, 32, 41, 47, 58, 72],
    tags: ["Keyword intelligence", "CRO"],
    accent: "blue",
    image: caseCommerceImg,
    imageAlt: "Glowing shopping bags and parcels in front of a rising chart",
  },
  {
    client: "Vertex Cloud",
    industry: "B2B SaaS",
    summary:
      "Positioned the brand inside AI answers and comparison queries, doubling qualified pipeline from search.",
    metrics: [
      { value: 212, suffix: "%", label: "Qualified pipeline" },
      { value: 64, suffix: "%", label: "AI answer share of voice" },
    ],
    trend: [6, 7, 9, 13, 12, 18, 22, 29, 33, 44, 55, 69],
    tags: ["AI search", "Digital PR"],
    accent: "violet",
    image: caseSaasImg,
    imageAlt: "Glowing cloud of connected points above rows of servers",
  },
];

export const whyFeatures: { icon: LucideIcon; title: string; text: string; accent: Accent }[] = [
  {
    icon: Gauge,
    title: "Speed to impact",
    text: "First technical wins ship in week two, not quarter two.",
    accent: "cyan",
  },
  {
    icon: Target,
    title: "Revenue, not rankings",
    text: "Every roadmap item is tied to pipeline or sales you can measure.",
    accent: "blue",
  },
  {
    icon: Workflow,
    title: "One connected team",
    text: "SEO, content, PR and paid media plan from one shared signal layer.",
    accent: "violet",
  },
  {
    icon: LineChart,
    title: "Forecasts you can plan on",
    text: "Traffic and revenue projections before you commit a budget.",
    accent: "cyan",
  },
];

export const whyIndicators = [
  {
    label: "Time to first measurable results",
    ours: 88,
    theirs: 38,
    oursText: "6 weeks",
    theirsText: "5 months",
  },
  {
    label: "Content velocity per month",
    ours: 94,
    theirs: 31,
    oursText: "40+ assets",
    theirsText: "8 assets",
  },
  {
    label: "Reporting transparency",
    ours: 100,
    theirs: 45,
    oursText: "Live",
    theirsText: "Monthly PDF",
  },
];

export const workflowSteps = [
  {
    icon: ScanSearch,
    title: "Neural audit",
    duration: "Week 1–2",
    text: "We scan your site, market and competitors to map every gap and opportunity.",
    outputs: ["Crawl & index map", "Competitor gap report", "Quick-win list"],
    stat: { value: "400+", label: "checks run on your site" },
  },
  {
    icon: BrainCircuit,
    title: "Strategy model",
    duration: "Week 2–3",
    text: "Forecasts turn findings into a prioritised roadmap with projected revenue impact.",
    outputs: ["12-month traffic forecast", "Prioritised roadmap", "Revenue projection"],
    stat: { value: "12 mo", label: "forecast before you commit" },
  },
  {
    icon: Rocket,
    title: "Launch sprints",
    duration: "Week 4+",
    text: "Engineers, editors and PR ship improvements in focused two-week sprints.",
    outputs: ["Technical fixes shipped", "Content published", "Links earned"],
    stat: { value: "2 wk", label: "sprint cycles" },
  },
  {
    icon: LineChart,
    title: "Learn & scale",
    duration: "Ongoing",
    text: "Live data retrains the plan, doubling down on what compounds.",
    outputs: ["Live dashboard", "Monthly model retrain", "Quarterly forecast review"],
    stat: { value: "24/7", label: "performance tracking" },
  },
];

/** Sample data for the interactive dashboard section. */
export const dashboardMonths = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export interface DashboardTab {
  id: string;
  label: string;
  total: number;
  decimals?: number;
  suffix?: string;
  delta: string;
  accent: Accent;
  series: number[];
}

export const dashboardTabs: DashboardTab[] = [
  {
    id: "traffic",
    label: "Organic traffic",
    total: 86.4,
    decimals: 1,
    suffix: "k",
    delta: "+38% vs last quarter",
    accent: "cyan",
    series: [22, 24, 27, 26, 31, 36, 41, 47, 52, 61, 72, 86.4],
  },
  {
    id: "rankings",
    label: "Top-3 rankings",
    total: 1284,
    delta: "+212 this quarter",
    accent: "blue",
    series: [410, 455, 470, 540, 610, 690, 760, 850, 930, 1040, 1150, 1284],
  },
  {
    id: "citations",
    label: "AI citations",
    total: 342,
    delta: "+64 this month",
    accent: "violet",
    series: [40, 48, 61, 75, 92, 118, 140, 171, 205, 248, 296, 342],
  },
];

export const visibilityScore = {
  value: 94,
  label: "AI visibility score",
  note: "Share of tracked questions where the brand is named",
};

export const channelMix: { label: string; value: number; accent: Accent }[] = [
  { label: "Organic search", value: 58, accent: "cyan" },
  { label: "AI answers", value: 24, accent: "violet" },
  { label: "Referral & PR", value: 18, accent: "blue" },
];

export const keywordMovers = [
  { keyword: "ai seo agency", from: 9, to: 1 },
  { keyword: "technical seo audit", from: 11, to: 2 },
  { keyword: "predictive keyword research", from: 14, to: 3 },
  { keyword: "answer engine optimization", from: 22, to: 4 },
];

export const modelEvents = [
  "Spotted rising demand for “ai overview seo”",
  "Refreshed 12 articles that were losing clicks",
  "Fixed 38 crawl errors on product pages",
  "New citation in an AI answer for “best seo platform”",
  "Forecast updated: +9% sessions next month",
  "Earned a link from an industry publication",
  "Flagged a competitor gaining on 6 keywords",
];

export const testimonials = [
  {
    quote:
      "D4S showed us in the first month which pages would move revenue. Twelve months on, organic is our largest sales channel.",
    name: "Maya Okafor",
    role: "VP Marketing, Lumen Health",
    initials: "MO",
  },
  {
    quote:
      "The forecasting is uncanny. We planned our whole peak season around their keyword model and it landed within four percent.",
    name: "Daniel Reyes",
    role: "Head of Growth, Northwind Commerce",
    initials: "DR",
  },
  {
    quote:
      "They are the first agency that made AI search feel like an opportunity. We are now cited in answers our competitors are not.",
    name: "Priya Shah",
    role: "CMO, Vertex Cloud",
    initials: "PS",
  },
  {
    quote:
      "Clear reporting, fast sprints and a team that actually understands engineering constraints. It feels like an in-house squad.",
    name: "Tomas Lindqvist",
    role: "Founder, Arcline Studio",
    initials: "TL",
  },
];

export interface Plan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  featured: boolean;
  accent: Accent;
}

export const plans: Plan[] = [
  {
    name: "Launch",
    price: "$1,900",
    period: "/month",
    description: "For growing brands building a solid search foundation.",
    features: [
      "Full technical audit",
      "20 tracked keyword clusters",
      "4 AI-assisted articles a month",
      "Monthly strategy call",
      "Live reporting dashboard",
    ],
    cta: "Start with Launch",
    featured: false,
    accent: "cyan",
  },
  {
    name: "Growth",
    price: "$4,500",
    period: "/month",
    description: "For teams ready to make search their main growth channel.",
    features: [
      "Everything in Launch",
      "Predictive keyword intelligence",
      "12 expert-reviewed articles a month",
      "Digital PR & link earning",
      "AI search visibility tracking",
      "Fortnightly sprint reviews",
    ],
    cta: "Choose Growth",
    featured: true,
    accent: "blue",
  },
  {
    name: "Scale",
    price: "Custom",
    period: "",
    description: "For enterprises and multi-market brands with complex needs.",
    features: [
      "Everything in Growth",
      "Dedicated strategist & engineer",
      "International & multi-site SEO",
      "Paid media & CRO programme",
      "Custom data integrations",
      "Quarterly executive forecasts",
    ],
    cta: "Talk to us",
    featured: false,
    accent: "violet",
  },
];

export const faqs = [
  {
    q: "How quickly will we see results?",
    a: "Technical fixes often show movement within four to six weeks. Compounding growth in traffic and revenue typically builds from month three onward, and we share a forecast before you commit.",
  },
  {
    q: "How do you use AI in your work?",
    a: "AI handles analysis at a scale people cannot: clustering keywords, forecasting demand, spotting technical issues and drafting briefs. Strategists and editors review and approve everything before it ships.",
  },
  {
    q: "Will AI-written content hurt our rankings?",
    a: "Search engines reward helpful, original content regardless of how it was drafted. Every piece we publish is fact-checked, edited by a subject specialist and written in your brand voice.",
  },
  {
    q: "Do you optimise for AI answers as well as classic search?",
    a: "Yes. We track how often your brand is cited in AI answers and overviews, and structure content, entities and authority signals to increase that share.",
  },
  {
    q: "Is there a minimum contract?",
    a: "Engagements start with a three-month term so the work has time to compound. After that, plans run month to month with thirty days' notice.",
  },
  {
    q: "Can you work alongside our in-house team?",
    a: "Absolutely. Many clients have marketers or developers in-house. We plug into your tools, share one backlog and hand over documentation for everything we build.",
  },
];

export const budgets = ["Under $2k", "$2k – $5k", "$5k – $10k", "$10k+"] as const;
