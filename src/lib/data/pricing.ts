export interface PricingTier {
  id: string;
  name: string;
  audience: string;
  description: string;
  monthlyPrice: number;
  annualMonthlyPrice: number;
  highlighted?: boolean;
  badge?: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    name: "Free Explorer",
    audience: "For Getting Started",
    description:
      "Explore curated event inspirations and start organizing your first event idea.",
    monthlyPrice: 0,
    annualMonthlyPrice: 0,
    features: [
      "1 active event setup project",
      "Upload venue reference photos",
      "Full access to Wedding, Birthday, Debut, Corporate & Garden Gallery",
      "Basic theme, floral, and lighting notes",
    ],
    ctaLabel: "Start Free",
    ctaHref: "/register?plan=starter",
  },
  {
    id: "proposed-99",
    name: "PlanVista Monthly",
    audience: "Proposed Core Plan",
    description:
      "Our proposed ₱99 monthly subscription for planners and individuals—marked as proposed until officially confirmed.",
    monthlyPrice: 99,
    annualMonthlyPrice: 99,
    highlighted: true,
    badge: "Proposed Plan",
    features: [
      "Unlimited active event setup projects",
      "Venue photo uploads & layout customization notes",
      "Material, floral, and lighting palette organization",
      "Priority invitation to MirrorAR mobile AR previews",
    ],
    ctaLabel: "Reserve Proposed Plan",
    ctaHref: "/register?plan=proposed-99",
  },
  {
    id: "studio",
    name: "Studio & Agency",
    audience: "Proposed Team Plan",
    description:
      "For multi-planner studios and venue partners coordinating high-volume events.",
    monthlyPrice: 499,
    annualMonthlyPrice: 499,
    features: [
      "Everything in PlanVista Monthly",
      "Multi-planner team collaboration",
      "Shared studio inspiration & material library",
      "Dedicated onboarding & partnership support",
    ],
    ctaLabel: "Contact for Studio",
    ctaHref: "/contact?subject=Studio%20Plan%20Inquiry",
  },
];

export const PRICING_FAQS = [
  {
    question: "Is the ₱99 monthly subscription officially live yet?",
    answer:
      "The ₱99 monthly subscription is currently a proposed plan until officially confirmed. You can create an account for free today to explore the web workspace and reserve early access.",
  },
  {
    question: "When will MirrorAR mobile augmented reality be available?",
    answer:
      "MirrorAR is our proposed smartphone AR visualization concept currently in development. Early members will receive invitations as mobile AR testing opens.",
  },
  {
    question: "Can I use PlanVista if I’m not a professional event planner?",
    answer:
      "Yes. PlanVista is built for both professional event planners and individuals aged 18–35 planning weddings, birthdays, debuts, and family gatherings.",
  },
  {
    question: "Will I be charged right now if I sign up?",
    answer:
      "No. Creating a PlanVista account is currently free while our proposed subscription tiers are being finalized.",
  },
];
