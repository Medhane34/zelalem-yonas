// types/services.ts
import {
  ScaleIcon,
  DocumentIcon,
  BuildingLibraryIcon,
  DocumentCheckIcon,
  GlobeAltIcon,
  HomeIcon,
  BanknotesIcon,
  ShieldCheckIcon,
  ChartBarIcon,
  BriefcaseIcon,
  BuildingOfficeIcon,
  UserGroupIcon,
  ArrowPathIcon,
  HandThumbUpIcon,
} from "@heroicons/react/24/outline";

export interface ServiceHero {
  title: string;
  tagline: string;
  description: string;
  badges: string[];
  heroImage: string;
  contactUrl?: string;
}

export interface Stat {
  value: string;
  label: string;
  iconName: string;
}

export interface Feature {
  title: string;
  description: string;
  iconName: string;
  stats?: string[];
  isHighlighted?: boolean;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface FormField {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "textarea" | "select" | "checkbox";
  options?: string[];
  required: boolean;
}

export interface Service {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  iconName: string;
  hero: ServiceHero;
  features: Feature[];
  stats: Stat[];
  statsImage: string | null;
  process: { step: string; description: string; iconName?: string }[];
  faqs: FAQ[];
  formFields: FormField[];
  cta: { text: string; href: string };
}

export const services: Service[] = [
  {
    slug: "criminal-law",
    title: "Criminal Law",
    hero: {
      title: "Defending Your Rights in Criminal Cases",
      tagline: "Expert Representation in Ethiopian Courts",
      description: "From arrest to trial, we provide aggressive defense for clients facing criminal charges under the Ethiopian Criminal Code, ensuring fair trials and protecting your rights.",
      badges: ["Criminal Defense", "Court Representation", "Plea Bargaining", "Appeals"],
      heroImage: "/services/Criminal-Law-Hero.jpeg",
      contactUrl: "/contact?service=criminal-law",
    },
    description: "Comprehensive criminal defense services for clients accused of offenses under Ethiopian law.",
    longDescription:
      "Criminal law in Ethiopia involves serious charges like theft, assault, or corruption under the Criminal Code of 2004. Our experienced attorneys handle investigations, bail hearings, and trials, leveraging local precedents from the Federal Supreme Court to secure dismissals or reduced sentences. We prioritize client rights, including fair trial guarantees under the Constitution.",
    iconName: "ScaleIcon",
    features: [
      { 
        title: "Criminal Investigation Defense", 
        description: "Immediate intervention in police investigations to protect evidence and rights from the outset.", 
        iconName: "ShieldCheckIcon", 
        stats: ["500+ Cases Handled"] 
      },
      { 
        title: "Courtroom Representation", 
        description: "Aggressive advocacy in Federal and Regional Courts, from bail to verdict.", 
        iconName: "GavelIcon", 
        isHighlighted: true 
      },
      
      { 
        title: "Appeal & Post-Conviction Relief", 
        description: "Challenge convictions through appeals to higher courts or habeas corpus.", 
        iconName: "ArrowPathIcon" 
      },
    ],
    process: [
      { step: "Initial Consultation", description: "Assess charges, rights, and defense strategy.", iconName: "file" },
      { step: "Investigation Response", description: "Gather evidence and prepare for police/prosecutor interactions.", iconName: "shield" },
      { step: "Resolution & Appeal", description: "Secure outcome or appeal if needed.", iconName: "scale" },
    ],
    stats: [
      { value: "97%", label: "Case Success Rate", iconName: "CheckCircleIcon" },
      { value: "500+", label: "Cases Defended", iconName: "ShieldCheckIcon" },
      { value: "85%", label: "Plea Reductions", iconName: "ArrowDownIcon" },
      { value: "<6 mo", label: "Avg Resolution Time", iconName: "ClockIcon" },
    ],
    statsImage: "/services/criminal-law-stats.jpeg",
    faqs: [
      { question: "What are common criminal charges in Ethiopia?", answer: "Under the Criminal Code, theft (Art. 661), assault (Art. 539), and corruption (Art. 408)—we specialize in all." },
      { question: "What happens after arrest?", answer: "You have rights to counsel; we intervene immediately for bail and investigation protection." },
      { question: "Can charges be dismissed?", answer: "Yes, via evidence challenges or procedural errors—our rate is 40% dismissals pre-trial." },
      { question: "What is the penalty for serious crimes?", answer: "Up to life imprisonment; we negotiate reductions or acquittals based on circumstances." },
    ],
    formFields: [
      { name: "name", label: "Full Name", type: "text", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "phone", label: "Phone", type: "tel", required: true },
      { name: "chargeType", label: "Type of Charge", type: "select", options: ["Theft", "Assault", "Corruption"], required: true },
      { name: "details", label: "Case Details", type: "textarea", required: true },
      { name: "consent", label: "I consent to contact", type: "checkbox", required: true },
    ],
    cta: { text: "Schedule Criminal Defense Consultation", href: "/contact" },
  },
  {
    slug: "construction-law",
    title: "Construction Law",
    hero: {
      title: "Protect Your Construction Projects from Legal Risks",
      tagline: "Minimizing Disputes in Ethiopian Infrastructure",
      description: "From contracts to claims, we safeguard your projects against delays, disputes, and regulatory hurdles in Ethiopia's booming construction sector.",
      badges: ["Contract Drafting", "Dispute Resolution", "Regulatory Compliance", "Claims Management"],
      heroImage: "/services/construction-law-hero.jpeg",
      contactUrl: "/contact?service=construction-law",
    },
    description: "Legal support for construction contracts, disputes, and compliance in Ethiopia.",
    longDescription:
      "Ethiopia's construction boom brings opportunities—and risks. We draft ironclad contracts under the Ethiopian Civil Code, resolve FIDIC disputes, and ensure compliance with the Construction Works Proclamation, helping contractors avoid costly delays and litigation.",
    iconName: "BuildingLibraryIcon",
    features: [
      { 
        title: "Contract Drafting & Negotiation", 
        description: "FIDIC-compliant contracts to protect against scope creep and payment delays.", 
        iconName: "DocumentCheckIcon", 
        stats: ["$180M in Projects Covered"] 
      },
      { 
        title: "Dispute Resolution", 
        description: "Arbitration and mediation to resolve claims efficiently without court.", 
        iconName: "ScaleIcon", 
        isHighlighted: true 
      },
      { 
        title: "Claims Management", 
        description: "Recover losses from variations, delays, or defects through expert claims." ,
        iconName: "ChartBarIcon" 
      },
    ],
    process: [
      { step: "Contract Review", description: "Analyze and draft agreements to mitigate risks.", iconName: "document-check" },
      { step: "Project Monitoring", description: "Ongoing compliance and dispute prevention.", iconName: "chart" },
      { step: "Resolution", description: "Arbitrate or litigate to secure your rights.", iconName: "scale" },
    ],
    stats: [
      { value: "85%", label: "Dispute Resolution Rate", iconName: "HandshakeIcon" },
      { value: "$180M", label: "Projects Managed", iconName: "BuildingOfficeIcon" },
      { value: "95%", label: "Compliance Accuracy", iconName: "CheckCircleIcon" },
      { value: "22", label: "Arbitrations Won", iconName: "TrophyIcon" },
    ],
    statsImage: "/services/construction-law-stat.jpeg",
    faqs: [
      { question: "What are common construction disputes in Ethiopia?", answer: "Delays, variations, and payment under the Civil Code—we resolve 85% without court." },
      { question: "How do FIDIC contracts protect contractors?", answer: "Standard clauses for extensions, claims; we customize for Ethiopian law." },
      { question: "What is the role of arbitration in construction?", answer: "Faster than court (6-12 months); we represent in Ethiopian Arbitration Institute." },
      { question: "Can I recover losses from defective work?", answer: "Yes, via liquidated damages; we quantify and enforce claims." },
    ],
    formFields: [
      { name: "name", label: "Full Name", type: "text", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "phone", label: "Phone", type: "tel", required: true },
      { name: "projectType", label: "Project Type", type: "select", options: ["Residential", "Commercial", "Infrastructure"], required: true },
      { name: "estimatedValue", label: "Estimated Project Value (ETB)", type: "text", required: true },
      { name: "consent", label: "I consent to contact", type: "checkbox", required: true },
    ],
    cta: { text: "Schedule Construction Law Consultation", href: "/contact" },
  },
  {
    slug: "litigation-arbitration",
    title: "Litigation & Arbitration",
    hero: {
      title: "Resolve Disputes Through Strategic Litigation & Arbitration",
      tagline: "85% Favorable Outcomes",
      description: "From commercial disputes to arbitration, we advocate aggressively to secure efficient resolutions in Ethiopian courts and panels.",
      badges: ["Commercial Litigation", "Arbitration", "Appeals", "Mediation"],
      heroImage: "/services/litigation-arbitration-hero.jpeg",
      contactUrl: "/contact?service=litigation-arbitration",
    },
    description: "Expert litigation and arbitration services for business and individual disputes.",
    longDescription:
      "Litigation in Ethiopia follows the Civil Procedure Code, with arbitration under the Arbitration and Conciliation Proclamation. We handle commercial, construction, and IP disputes, achieving 85% favorable outcomes through meticulous preparation and alternative dispute resolution.",
    iconName: "ScaleIcon",
    features: [
      { 
        title: "Commercial Litigation", 
        description: "Contract breaches, partnerships, and business torts in Federal Courts.", 
        iconName: "HandshakeIcon", 
        stats: ["85% Favorable Rulings"] 
      },
      { 
        title: "Arbitration & Mediation", 
        description: "Private, efficient resolution via Ethiopian Arbitration Institute.", 
        iconName: "GavelIcon", 
        isHighlighted: true 
      },
    
      { 
        title: "Pre-Litigation", 
        description: "Demand letters and negotiations to avoid costly trials.", 
        iconName: "DocumentTextIcon" 
      },
    ],
    process: [
      { step: "Case Evaluation", description: "Assess merits and strategy for litigation or ADR.", iconName: "search" },
      { step: "Discovery", description: "Gather evidence, depose witnesses, file motions.", iconName: "file" },
      { step: "Enforcement/Appeal", description: "Secure judgment or appeal if needed.", iconName: "scale" },
    ],
    stats: [
      { value: "85%", label: "Favorable Outcomes", iconName: "GavelIcon" },
      { value: "18/20", label: "Trials Won", iconName: "TrophyIcon" },
      { value: "$14M", label: "Claims Recovered", iconName: "CurrencyDollarIcon" },
      { value: "95%", label: "Mediation Success", iconName: "HandshakeIcon" },
    ],
    statsImage: "/services/litigation-arbitration-hero.jpeg",
    faqs: [
      { question: "What is the difference between litigation and arbitration in Ethiopia?", answer: "Litigation is public court (Civil Procedure Code); arbitration is private (Proclamation No. 871/2014)—we choose based on cost/speed." },
      { question: "How long do court cases take?", answer: "6-18 months; we expedite via motions and mediation." },
      { question: "Can I recover legal fees?", answer: "Yes, under loser-pays rule in some cases; we pursue cost recovery." },
      { question: "What is FIDIC arbitration for construction?", answer: "International standard for disputes; we represent in panels." },
    ],
    formFields: [
      { name: "name", label: "Full Name", type: "text", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "phone", label: "Phone", type: "tel", required: true },
      { name: "disputeType", label: "Dispute Type", type: "select", options: ["Commercial", "Construction", "IP"], required: true },
      { name: "estimatedValue", label: "Estimated Dispute Value (ETB)", type: "text", required: true },
      { name: "consent", label: "I consent to contact", type: "checkbox", required: true },
    ],
    cta: { text: "Schedule Litigation Consultation", href: "/contact" },
  },
  {
    slug: "labour-law",
    title: "Labour Law",
    hero: {
      title: "Navigate Employment Disputes with Expertise",
      tagline: "95% Mediation Success Rate",
      description: "From wrongful termination to wage claims, we represent employers and employees in Ethiopian labour law matters under the Labour Proclamation.",
      badges: ["Employment Contracts", "Dispute Resolution", "Compliance Audits", "Collective Bargaining"],
      heroImage: "/services/labour-law-hero.jpg",
      contactUrl: "/contact?service=labour-law",
    },
    description: "Comprehensive labour law services for employers and employees in Ethiopia.",
    longDescription:
      "Ethiopian labour law is governed by Proclamation No. 377/2003, covering contracts, disputes, and rights. We draft compliant agreements, mediate terminations, and litigate unfair labour practices, achieving 95% mediation success to resolve issues without court.",
    iconName: "UserGroupIcon",
    features: [
      { 
        title: "Employment Contracts", 
        description: "Draft and review agreements compliant with Ethiopian Labour Proclamation.", 
        iconName: "DocumentCheckIcon", 
        stats: ["95% Mediation Success"] 
      },
      { 
        title: "Dispute Mediation", 
        description: "Resolve terminations, harassment, and wage disputes out of court.", 
        iconName: "HandshakeIcon", 
        isHighlighted: true 
      },
      { 
        title: "Collective Bargaining", 
        description: "Negotiate union agreements and represent in labour tribunals.", 
        iconName: "ArrowPathIcon" 
      },
    ],
    process: [
      { step: "Contract Review", description: "Audit agreements for compliance and fairness.", iconName: "document-check" },
      { step: "Dispute Assessment", description: "Evaluate claims and recommend mediation or litigation.", iconName: "search" },
      { step: "Tribunal Representation", description: "Advocate in Labour Relations Board if needed.", iconName: "scale" },
    ],
    stats: [
      { value: "95%", label: "Mediation Success Rate", iconName: "HandshakeIcon" },
      { value: "320+", label: "Contracts Reviewed", iconName: "DocumentIcon" },
      { value: "100%", label: "Compliance Accuracy", iconName: "CheckCircleIcon" },
      { value: "88%", label: "Tribunal Wins", iconName: "GavelIcon" },
    ],
    statsImage: "/services/labour-law-stat.jpeg",
    faqs: [
      { question: "What are employee rights under Ethiopian labour law?", answer: "Proclamation No. 377/2003 guarantees fair wages, safe conditions; we enforce these." },
      { question: "How do I terminate an employee legally?", answer: "With notice and severance; we draft compliant terminations to avoid claims." },
      { question: "What is wrongful termination?", answer: "Dismissal without cause or discrimination—we represent in claims." },
      { question: "Can I have non-compete clauses?", answer: "Limited to 2 years; we ensure enforceability." },
    ],
    formFields: [
      { name: "name", label: "Full Name", type: "text", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "phone", label: "Phone", type: "tel", required: true },
      { name: "employmentIssue", label: "Employment Issue", type: "select", options: ["Termination", "Wages", "Harassment"], required: true },
      { name: "details", label: "Case Details", type: "textarea", required: true },
      { name: "consent", label: "I consent to contact", type: "checkbox", required: true },
    ],
    cta: { text: "Schedule Labour Law Consultation", href: "/contact" },
  },
  {
    slug: "investment-law",
    title: "Investment Law",
    hero: {
      title: "Secure Your Investments with Expert Guidance",
      tagline: "12 Foreign Investors Assisted",
      description: "We facilitate FDI, joint ventures, and investment incentives under Ethiopia's Investment Proclamation, helping foreign and domestic investors navigate regulations and maximize returns.",
      badges: ["FDI Licensing", "Joint Ventures", "Investment Incentives", "Regulatory Compliance"],
      heroImage: "/services/Investment-law-hero.jpg",
      contactUrl: "/contact?service=investment-law",
    },
    description: "Legal support for foreign direct investment and joint ventures in Ethiopia.",
    longDescription:
      "Ethiopia's Investment Proclamation No. 1180/2020 offers incentives for FDI—we secure licenses, draft joint ventures, and ensure compliance with the Ethiopian Investment Commission. With experience in 12 foreign investors, we protect your capital and facilitate growth.",
    iconName: "GlobeAltIcon",
    features: [
      { 
        title: "FDI Licensing", 
        description: "Secure investment permits and incentives for foreign capital.", 
        iconName: "DocumentCheckIcon", 
        stats: ["12 Investors Assisted"] 
      },
      { 
        title: "Joint Ventures & Partnerships", 
        description: "Structure collaborations compliant with Proclamation No. 1180.", 
        iconName: "HandshakeIcon", 
        isHighlighted: true 
      },
      
      { 
        title: "Regulatory Compliance", 
        description: "Navigate EIC approvals and ongoing reporting requirements.", 
        iconName: "CheckCircleIcon" 
      },
    ],
    process: [
      { step: "Investment Assessment", description: "Evaluate eligibility for incentives and structure.", iconName: "chart" },
      { step: "Application Preparation", description: "Compile documents for EIC submission.", iconName: "document-check" },
      { step: "Ongoing Compliance", description: "Monitor reporting and renewals.", iconName: "check" },
    ],
    stats: [
      { value: "12+", label: "Foreign Investors Assisted", iconName: "UsersIcon" },
      { value: "$5M+", label: "Investment Value", iconName: "CurrencyDollarIcon" },
      { value: "100%", label: "Approval Rate", iconName: "CheckCircleIcon" },
      { value: "50%", label: "Incentive Savings", iconName: "ArrowDownIcon" },
    ],
    statsImage: "/services/Investment-law-stat.jpeg",
    faqs: [
      { question: "What is FDI in Ethiopia?", answer: "Foreign Direct Investment under Proclamation 1180—minimum $200K for non-equity." },
      { question: "What incentives are available?", answer: "Tax holidays up to 5 years for manufacturing; we maximize your benefits." },
      { question: "How long does licensing take?", answer: "30-60 days; we expedite with complete applications." },
      { question: "Can locals partner with foreigners?", answer: "Yes, joint ventures allowed; we draft compliant agreements." },
    ],
    formFields: [
      { name: "name", label: "Full Name", type: "text", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "phone", label: "Phone", type: "tel", required: true },
      { name: "investmentType", label: "Investment Type", type: "select", options: ["FDI", "Joint Venture", "Expansion"], required: true },
      { name: "estimatedAmount", label: "Estimated Investment (USD)", type: "text", required: true },
      { name: "consent", label: "I consent to contact", type: "checkbox", required: true },
    ],
    cta: { text: "Schedule Investment Law Consultation", href: "/contact" },
  },
  {
    slug: "property-taxes",
    title: "Property Taxes",
    hero: {
      title: "Minimize Property Tax Burdens in Ethiopia",
      tagline: "30% Average Reductions",
      description: "We challenge assessments, appeal valuations, and optimize ownership to reduce property taxes for residential and commercial properties under Ethiopian law.",
      badges: ["Tax Appeals", "Valuation Challenges", "Exemptions", "Compliance"],
      heroImage: "/services/property-taxes-hero.jpeg",
      contactUrl: "/contact?service=property-taxes",
    },
    description: "Expert property tax appeals and optimization for Ethiopian property owners.",
    longDescription:
      "Property taxes in Ethiopia are governed by Proclamation No. 785/2013, with rates up to 2% of value. We reduce bills through appeals, homestead exemptions, and valuation disputes, achieving 30% average reductions for clients in Addis Ababa and regions.",
    iconName: "HomeIcon",
    features: [
      { 
        title: "Assessment Appeals", 
        description: "Challenge unfair valuations with expert appraisals and evidence." ,
        iconName: "GavelIcon", 
        stats: ["30% Avg Reduction"] 
      },
      { 
        title: "Exemption Applications", 
        description: "Apply for homestead or agricultural exemptions to lower liability.",
        iconName: "ShieldCheckIcon", 
        isHighlighted: true 
      },
      
      { 
        title: "Compliance Audits", 
        description: "Review records to avoid penalties and ensure accurate filings.",
        iconName: "CheckCircleIcon" 
      },
    ],
    process: [
      { step: "Assessment Review", description: "Analyze bill for errors and over-valuation.", iconName: "search" },
      { step: "Appraisal", description: "Obtain independent value to support appeal.", iconName: "chart" },
      { step: "Resolution", description: "Negotiate or litigate for reduction.", iconName: "scale" },
    ],
    stats: [
      { value: "30%", label: "Average Reduction", iconName: "ArrowDownIcon" },
      { value: "120+", label: "Properties Assisted", iconName: "HomeIcon" },
      { value: "$2.1M", label: "Total Savings", iconName: "CurrencyDollarIcon" },
      { value: "92%", label: "Appeal Success", iconName: "CheckCircleIcon" },
    ],
    statsImage: "/services/property-taxes-stat.jpeg",
    faqs: [
      { question: "How do I appeal a property tax assessment in Addis Ababa?", answer: "File within 30 days to the Regional Tax Commission; we handle evidence and hearings." },
      { question: "What exemptions are available for residential property?", answer: "Homestead exemption up to ETB 100,000; we apply for you." },
      { question: "Can commercial properties reduce taxes?", answer: "Yes, via abatements for economic development—we've saved 25% for businesses." },
      { question: "What if my appeal is denied?", answer: "Escalate to administrative review or court; 70% of our escalated cases succeed." },
    ],
    formFields: [
      { name: "name", label: "Full Name", type: "text", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "phone", label: "Phone", type: "tel", required: true },
      { name: "propertyType", label: "Property Type", type: "select", options: ["Residential", "Commercial", "Industrial"], required: true },
      { name: "estimatedValue", label: "Estimated Value (ETB)", type: "text", required: true },
      { name: "consent", label: "I consent to contact", type: "checkbox", required: true },
    ],
    cta: { text: "Schedule Property Tax Consultation", href: "/contact" },
  },
  {
    slug: "family-law",
    title: "Family Law",
    hero: {
      title: "Compassionate Guidance in Family Law Matters",
      tagline: "Protecting Families in Transition",
      description: "From divorce to custody, we advocate for fair resolutions that prioritize your family's well-being and future stability.",
      badges: ["Divorce & Separation", "Child Custody", "Alimony", "Adoption"],
      heroImage: "/services/family-law-hero.jpg",
      contactUrl: "/contact?service=family-law",
    },
    description: "Sensitive family law services including divorce, custody, and adoption in Ethiopia.",
    longDescription:
      "Family law in Ethiopia is governed by the Revised Family Code of 2000, emphasizing equitable division and child welfare. We handle divorces, custody battles, and adoptions with empathy, achieving amicable resolutions in 95% of cases while fiercely protecting your rights.",
    iconName: "UsersIcon",
    features: [
      { 
        title: "Divorce & Separation", 
        description: "Equitable division of assets and spousal support under the Family Code." ,
        iconName: "HeartIcon", 
        stats: ["95% Amicable Resolutions"] 
      },
      { 
        title: "Child Custody & Support", 
        description: "Prioritize child welfare in custody arrangements and support calculations.",
        iconName: "ChildIcon", 
        isHighlighted: true 
      },
      { 
        title: "Adoption & Guardianship", 
        description: "Navigate adoption processes for domestic and international families.",
        iconName: "FamilyIcon" 
      },
    ],
    process: [
      { step: "Initial Assessment", description: "Understand family dynamics and legal goals.", iconName: "search" },
      { step: "Negotiation", description: "Mediate agreements to avoid court.", iconName: "document" },
      { step: "Post-Resolution Support", description: "Enforce agreements and modify as circumstances change.", iconName: "check" },
    ],
    stats: [
      { value: "95%", label: "Amicable Resolutions", iconName: "HandshakeIcon" },
      { value: "85", label: "Custody Cases Won", iconName: "TrophyIcon" },
      { value: "320+", label: "Families Served", iconName: "UsersIcon" },
      { value: "98%", label: "Support Enforcement", iconName: "CheckCircleIcon" },
    ],
    statsImage: "/services/family-law-stat.jpeg",
    faqs: [
      { question: "How is property divided in Ethiopian divorce?", answer: "Equitable distribution under Family Code Art. 78; we ensure fair split." },
      { question: "What factors determine child custody?", answer: "Child's best interest—welfare, stability; we advocate for your parenting plan." },
      { question: "How long does divorce take in Ethiopia?", answer: "3-6 months with mediation; we expedite uncontested cases." },
      { question: "Can I get alimony after divorce?", answer: "Yes, based on need; we calculate and enforce." },
    ],
    formFields: [
      { name: "name", label: "Full Name", type: "text", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "phone", label: "Phone", type: "tel", required: true },
      { name: "familyIssue", label: "Family Issue", type: "select", options: ["Divorce", "Custody", "Alimony"], required: true },
      { name: "details", label: "Case Details", type: "textarea", required: true },
      { name: "consent", label: "I consent to contact", type: "checkbox", required: true },
    ],
    cta: { text: "Schedule Family Law Consultation", href: "/contact" },
  },
  {
    slug: "succession-case",
    title: "Succession Case",
    hero: {
      title: "Resolve Inheritance Disputes with Compassion",
      tagline: "Guiding Families Through Legacy Transitions",
      description: "We handle contested wills, probate challenges, and succession planning under Ethiopian law, ensuring fair distribution and family harmony.",
      badges: ["Will Contests", "Probate", "Succession Planning", "Dispute Resolution"],
      heroImage: "/services/succession-case-hero.jpeg",
      contactUrl: "/contact?service=succession-case",
    },
    description: "Expert handling of inheritance disputes and succession planning in Ethiopia.",
    longDescription:
      "Succession cases in Ethiopia follow the Civil Code (Arts. 817-1059), often leading to family conflicts over wills or intestate distribution. We mediate disputes, contest invalid wills, and plan for smooth probate, preserving family ties while upholding the law.",
    iconName: "DocumentIcon",
    features: [
      { 
        title: "Will Contests", 
        description: "Challenge undue influence or invalid executions in probate court." ,
        iconName: "GavelIcon", 
        stats: ["95% Mediation Success"] 
      },
      { 
        title: "Probate Administration", 
        description: "Manage estate settlement, creditor claims, and asset distribution.",
        iconName: "ShieldCheckIcon", 
        isHighlighted: true 
      },
      
      { 
        title: "Intestate Succession", 
        description: "Navigate distribution when no will exists under Civil Code." ,
        iconName: "ArrowPathIcon" 
      },
    ],
    process: [
      { step: "Estate Review", description: "Assess will, assets, and potential disputes.", iconName: "file" },
      { step: "Mediation", description: "Facilitate family agreements to avoid litigation.", iconName: "check" },
      { step: "Distribution", description: "Execute final settlement per law or agreement.", iconName: "banknotes" },
    ],
    stats: [
      { value: "95%", label: "Mediation Success", iconName: "HandshakeIcon" },
      { value: "180+", label: "Estates Settled", iconName: "DocumentIcon" },
      { value: "$28M", label: "Assets Distributed", iconName: "CurrencyDollarIcon" },
      { value: "92%", label: "Dispute Resolutions", iconName: "CheckCircleIcon" },
    ],
    statsImage: "/services/succession-case-hero.jpeg",
    faqs: [
      { question: "What is intestate succession in Ethiopia?", answer: "Civil Code Art. 837: Spouses/children inherit; we guide distribution." },
      { question: "How do I contest a will?", answer: "File within 3 years for undue influence; we gather evidence." },
      { question: "What is probate in Ethiopia?", answer: "Court validation of will; we expedite to 6 months." },
      { question: "Can I disinherit family members?", answer: "Limited—forced heirship for children; we plan around it." },
    ],
    formFields: [
      { name: "name", label: "Full Name", type: "text", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "phone", label: "Phone", type: "tel", required: true },
      { name: "estateIssue", label: "Estate Issue", type: "select", options: ["Will Contest", "Probate", "Distribution"], required: true },
      { name: "details", label: "Case Details", type: "textarea", required: true },
      { name: "consent", label: "I consent to contact", type: "checkbox", required: true },
    ],
    cta: { text: "Schedule Succession Consultation", href: "/contact" },
  },
];