// ─── Site config: central place for all copy and content ─────────────────────
// Edit this file to rebrand and customize the landing page.

export interface SiteMeta {
  siteName: string
  tagline: string
  metaTitle?: string
  metaDescription?: string
}

export interface NavLink {
  label: string
  href: string
}

export interface HeroConfig {
  headline: string
  description: string
  ctaText: string
  ctaHref?: string
  trustedByLabel?: string
  trustedByBrands?: string[]
}

export interface FeatureItem {
  icon: string
  title: string
  description: string
}

export interface PricingPlan {
  name: string
  monthly: number
  yearly: number
  description: string
  features: string[]
  cta: string
  highlighted: boolean
  badge?: string
}

/** Optional overrides for highlighted pricing card (Pro-style). Leave unset to use theme from index.css. */
export interface PricingCardStyle {
  /** Background of the highlighted card (e.g. '#78fcd6') */
  highlightBg?: string
  /** Text color on highlighted card (e.g. '#141a18') */
  highlightFg?: string
  /** Badge background (e.g. '#bef5b4') */
  badgeBg?: string
  /** Badge text color (e.g. '#141a18') */
  badgeFg?: string
  /** CTA button background on highlighted card (e.g. '#141a18') */
  ctaBg?: string
  /** CTA button text (e.g. '#ffffff') */
  ctaFg?: string
  /** Card border radius (e.g. '1rem', '24px') */
  cardRadius?: string
}

export interface Testimonial {
  name: string
  role: string
  company: string
  quote: string
  initials: string
}

export interface FAQItem {
  q: string
  a: string
}

export interface CTAConfig {
  heading: string
  description: string
  ctaText: string
  ctaHref?: string
}

export interface SocialLinks {
  twitter?: string
  github?: string
  linkedin?: string
}

export interface FooterConfig {
  tagline?: string
  linkColumns: Record<string, string[]>
  socialLinks: SocialLinks
}

export interface SiteConfig {
  meta: SiteMeta
  nav: {
    links: NavLink[]
    ctaText: string
    ctaHref?: string
  }
  hero: HeroConfig
  features: {
    sectionTitle: string
    sectionDescription: string
    items: FeatureItem[]
  }
  pricing: {
    sectionTitle: string
    sectionDescription: string
    toggleLabels?: { annual: string; monthly: string }
    /** Optional style overrides for the highlighted pricing card (theme defaults in index.css) */
    cardStyle?: PricingCardStyle
    plans: PricingPlan[]
  }
  testimonials: {
    sectionTitle: string
    sectionDescription: string
    items: Testimonial[]
  }
  faq: {
    sectionTitle: string
    sectionDescription: string
    items: FAQItem[]
  }
  cta: CTAConfig
  footer: FooterConfig
}

export const siteConfig: SiteConfig = {
  meta: {
    siteName: 'Synapse',
    tagline: 'Intelligence that scales with you',
    metaTitle: 'Synapse AI — Intelligent Automation Platform',
    metaDescription:
      'Deploy production-ready AI workflows in minutes. Automate analysis, generate insights, and connect any data source — no ML expertise required.',
  },
  nav: {
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Testimonials', href: '#testimonials' },
    ],
    ctaText: 'Try for Free',
    ctaHref: '/',
  },
  hero: {
    headline: 'Unleash the Power of AI Agents',
    description:
      'Deploy production-ready AI workflows in minutes. Automate analysis, generate insights, and connect any data source.',
    ctaText: 'Signup for free',
    ctaHref: '/',
    trustedByLabel: 'Trusted by fast-growing startups',
    trustedByBrands: ['Vercel', 'Stripe', 'Linear', 'Notion', 'Figma', 'Supabase'],
  },
  features: {
    sectionTitle: 'Empower Your Workflow with AI',
    sectionDescription:
      'Ask your AI Agent for real-time collaboration, seamless integrations, and actionable insights to streamline your operations.',
    items: [
      {
        icon: 'Network',
        title: 'Neural Pipeline Builder',
        description:
          'Compose AI workflows with drag-and-drop precision. Chain models, transformations, and data sources into production-grade pipelines.',
      },
      {
        icon: 'Zap',
        title: 'Real-Time Inference',
        description:
          'Sub-100ms latency on every prediction. Intelligent load balancing and auto-scaling infrastructure.',
      },
      {
        icon: 'Cpu',
        title: 'Multi-Model Orchestration',
        description:
          'Route requests across GPT-4o, Claude 3.5, Gemini Pro. Optimize for cost, speed, or accuracy.',
      },
      {
        icon: 'BarChart3',
        title: 'Automated Analytics',
        description:
          'Turn raw data into executive-ready reports in seconds. Natural language queries, anomaly detection, and trend forecasting.',
      },
      {
        icon: 'Shield',
        title: 'Enterprise Security',
        description:
          'SOC 2 Type II certified with end-to-end encryption. Role-based access, audit logs, and HIPAA/GDPR compliance built in.',
      },
      {
        icon: 'Waves',
        title: 'Semantic Memory',
        description:
          'Context-aware AI that remembers. Vector storage, knowledge graphs, and RAG pipelines that make every interaction smarter.',
      },
    ],
  },
  pricing: {
    sectionTitle: 'Pricing built for every developer',
    sectionDescription:
      'Choose a plan that fits your coding workflow, from individuals starting out to growing professionals and large organizations.',
    toggleLabels: { annual: 'Annually', monthly: 'Monthly' },
    plans: [
      {
        name: 'Free',
        monthly: 0,
        yearly: 0,
        description: 'Perfect for individuals starting their journey.',
        features: [
          '5,000 API calls / month',
          '2 AI pipeline workflows',
          'GPT-4o-mini access',
          '1 GB vector storage',
          'Community support',
        ],
        cta: 'Get Started',
        highlighted: false,
      },
      {
        name: 'Pro',
        monthly: 20,
        yearly: 16,
        description: 'Ideal for professionals.',
        features: [
          '500,000 API calls / month',
          'Unlimited workflows',
          'All frontier models',
          '50 GB vector storage',
          'Priority support — 4 hr SLA',
          'Advanced analytics + RAG pipelines',
          'Custom model fine-tuning',
        ],
        cta: 'Join now',
        highlighted: true,
        badge: 'Popular',
      },
      {
        name: 'Ultra',
        monthly: 200,
        yearly: 160,
        description: 'Tailored solutions for teams.',
        features: [
          'Unlimited API calls',
          'Dedicated GPU infrastructure',
          'On-premise deployment option',
          'Unlimited vector storage',
          '24/7 dedicated support',
        ],
        cta: 'Talk to Sales',
        highlighted: false,
      },
    ],
  },
  testimonials: {
    sectionTitle: "Loved by developers",
    sectionDescription:
      "Hear how developers ship products faster, collaborate seamlessly, and build with confidence using Synapse's powerful AI tools.",
    items: [
      {
        name: 'Sarah Chen',
        role: 'Head of Data Science',
        company: 'Meridian Analytics',
        quote:
          'Synapse cut our model deployment time from 3 weeks to 4 hours. The pipeline builder alone is worth the entire subscription.',
        initials: 'SC',
      },
      {
        name: 'Marcus Webb',
        role: 'CTO',
        company: 'Fluxion Labs',
        quote:
          "We evaluated six AI platforms before choosing Synapse. Nothing comes close to the multi-model orchestration or the latency guarantees.",
        initials: 'MW',
      },
      {
        name: 'Priya Nair',
        role: 'ML Platform Lead',
        company: 'Apex Capital',
        quote:
          "The semantic memory layer completely transformed our customer support AI. Response quality improved 40% in the first week alone.",
        initials: 'PN',
      },
      {
        name: 'Jordan Reyes',
        role: 'Founder & CEO',
        company: 'NeuralStack',
        quote:
          "We went from proof-of-concept to production in 5 days. Synapse's RAG pipelines made what would've taken months completely trivial.",
        initials: 'JR',
      },
      {
        name: 'Aiko Tanaka',
        role: 'VP Engineering',
        company: 'Coherent Systems',
        quote:
          "Security compliance was our biggest blocker. Synapse's SOC 2 certification and VPC isolation gave our legal team confidence on day one.",
        initials: 'AT',
      },
      {
        name: 'Devon Blake',
        role: 'Senior Product Manager',
        company: 'Luminary SaaS',
        quote:
          "I'm not technical, but Synapse's natural language analytics lets me pull insights directly from our data warehouse. Genuinely magical.",
        initials: 'DB',
      },
    ],
  },
  faq: {
    sectionTitle: 'Frequently Asked Questions',
    sectionDescription:
      'Everything you need to know about Synapse and how it can transform your development workflow',
    items: [
      {
        q: 'What is Synapse and who is it for?',
        a: 'Synapse is an AI-powered automation platform designed for developers, teams, and organizations who want to accelerate their AI workflows. From individual developers to enterprise data teams, Synapse powers the AI layer across every industry.',
      },
      {
        q: 'How does multi-model orchestration work?',
        a: 'Synapse supports OpenAI (GPT-4o, GPT-4o-mini), Anthropic (Claude 3.5 Sonnet, Haiku), Google (Gemini 1.5 Pro, Flash), Mistral Large, Llama 3.1, and any model via custom REST endpoints. Requests are routed intelligently to optimize for cost, speed, or accuracy.',
      },
      {
        q: 'Can I deploy Synapse on my own infrastructure?',
        a: 'Yes. Enterprise plans include a fully self-hosted deployment option. Run Synapse entirely within your own VPC on AWS, GCP, or Azure using our Kubernetes manifests and Terraform modules.',
      },
      {
        q: "What's included in the free plan?",
        a: 'The free plan includes 5,000 API calls/month, 2 AI pipeline workflows, GPT-4o-mini access, 1 GB vector storage, and community support. Perfect for individual developers getting started.',
      },
      {
        q: 'How does the semantic memory and RAG system work?',
        a: "Connect any data source — PDFs, databases, APIs, websites — and Synapse automatically chunks, embeds, and indexes it into a managed vector store. Your pipelines retrieve semantically relevant context at inference time.",
      },
      {
        q: 'Is my data secure with Synapse?',
        a: 'Your prompts and data are never used to train external models. All data is encrypted in transit (TLS 1.3) and at rest (AES-256). Enterprise customers receive full VPC isolation. We are SOC 2 Type II certified, GDPR-compliant, and HIPAA-eligible.',
      },
    ],
  },
  cta: {
    heading: 'Coding made effortless',
    description:
      "Hear how developers ship products faster, collaborate seamlessly, and build with confidence using Synapse's powerful AI tools.",
    ctaText: 'Signup for free',
    ctaHref: '/',
  },
  footer: {
    tagline: 'Intelligence that scales with you',
    linkColumns: {
      Product: ['Features', 'Pricing', 'Integrations', 'Real-time Inference', 'Multi-Agent'],
      Company: ['About us', 'Our team', 'Careers', 'Brand', 'Contact'],
      Resources: ['Terms of use', 'API Reference', 'Documentation', 'Community', 'Support'],
    },
    socialLinks: {
      twitter: '/',
      github: '/',
      linkedin: '/',
    },
  },
}
