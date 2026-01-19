import type { WorkCase } from "$lib/types";

export const workCases: WorkCase[] = [
  {
  slug: "monger",
  title: "Monger",
  year: "2025",
  duration: "Ongoing",

  shortDesc: "Defined and built an early-stage product from problem discovery to MVP readiness, focused on translating real user pain points into a focused, testable solution.",
  badges: ["Product Discovery", "MVP Definition", "User Research", "Product Strategy", "Early-Stage Startup"],
  roles: ["Product Manager", "Product Owner"],
  problem: "Early-career individuals and Gen Z learners face fragmented learning resources, unclear guidance, and low signal-to-noise content, making it difficult to make confident decisions about skill development and career direction.",
  constraints: [
    "High uncertainty around user behavior and willingness to adopt",
    "Limited validation data in early discovery phase",
    "Small, cross-functional team with overlapping responsibilities",
    "Need to balance speed of learning with product quality",
    "Product positioned under Genzi Meraih Mimpi brand ecosystem"
  ],
  keyDecisions: [
    {
      decision: "Focused MVP scope on a narrow core problem instead of building a broad learning platform.",
      tradeOff: "Excluded several feature ideas that could attract wider audiences.",
      rationale: "Allowed faster validation of core assumptions and reduced risk of building unused features."
    },
    {
      decision: "Delayed automation-heavy features in favor of simpler, testable user flows.",
      tradeOff: "Higher manual effort in early iterations.",
      rationale: "Enabled faster feedback cycles and clearer learning before committing to complex engineering work."
    }
  ],
  approach: "Led product discovery through problem framing, user feedback synthesis, and assumption mapping. Defined MVP scope, PRD, and user journeys, designed UI/UX in Figma, and coordinated cross-functional execution toward alpha readiness.",
  outcomes: [
    "Clear MVP scope and prioritized feature set defined.",
    "Validated core problem assumptions through early user feedback.",
    "Alpha version prepared for controlled user testing."
  ],
  reflection: "Building Monger emphasized that early-stage products are less about perfect execution and more about disciplined learning. Reducing scope, testing assumptions early, and being comfortable with uncertainty proved more valuable than shipping many features.",
  images: [
    { src: "/images/monger/problem-framing.png", caption: "Problem framing and assumption mapping during early discovery.", intent: "Discovery" },
    { src: "/images/monger/user-flow.png", caption: "Core user flow designed for MVP validation.", intent: "User Flow" },
    { src: "/images/monger/ui-preview.png", caption: "Early UI exploration focused on clarity and low-friction onboarding.", intent: "UI" }
  ]
},
  {
    slug: "jaff-market-2025",
    title: "JAFF MARKET 2025",
    year: "2025",
    duration: "10 months",

    shortDesc: "Designed and delivered a high-traffic event platform under fixed deadlines and live operational constraints.",
    badges: ["Product Strategy", "Systems Thinking", "Live Event Operations", "High Traffic", "Multi-Stakeholder"],
    roles: ["Product Manager", "Project Manager"],
    problem: "The event required a unified digital platform to manage registration, ticketing, scheduling, and on-site operations. Previous workflows were fragmented, highly manual, and carried significant operational risk during the event.",
    constraints: [
      "Fixed event date with no possibility of delay",
      "Non-technical stakeholders from multiple divisions",
      "High concurrency during peak registration and check-in",
      "Live operational dependency during the event days",
      "Limited development time and team capacity"
    ],
    keyDecisions: [
      {
        decision: "Separated public-facing information, registration flow, and internal operational tools into distinct systems.",
        tradeOff: "Increased initial coordination and integration complexity.",
        rationale: "Reduced risk of failure during live operations and allowed focused optimization per system."
      },
      {
        decision: "Prioritized system stability and operational clarity over feature completeness.",
        tradeOff: "Several non-critical features were postponed.",
        rationale: "Ensured the platform remained reliable during peak usage and live event execution."
      }
    ],
    approach: "Led product discovery and requirement definition (BRD/PRD), designed system flows and user journeys, coordinated cross-functional teams, and established QA and monitoring strategies to support live operations.",
    outcomes: [
      "Platform remained stable throughout the event period.",
      "Operational teams were able to manage registration, scheduling, and check-in without manual workarounds.",
      "Reduced on-site issues and faster decision-making during the event."
    ],
    reflection: "Designing for live events reinforced the importance of building systems for reality, not ideal scenarios. Clarity in ownership and decision boundaries proved as critical as technical reliability.",
    images: [
      { src: "/images/jaff-market/overview.png", caption: "Public-facing event and registration overview.", intent: "UI" },
      { src: "/images/jaff-market/system-flow.png", caption: "System flow separating public, registration, and operational layers.", intent: "System Flow" },
      { src: "/images/jaff-market/live-ops.png", caption: "Operational dashboard used during live event execution.", intent: "Live Ops" }
    ]
  },
  {
    slug: "jaff-market-2024",
    title: "JAFF MARKET 2024",
    year: "2024",
    duration: "10 months",
    shortDesc: "Designed and delivered a high-traffic event platform under fixed deadlines and live operational constraints.",
    badges: ["Product Strategy", "Systems Thinking", "Live Event Operations", "High Traffic", "Multi-Stakeholder"],
    roles: ["Product Manager", "Project Manager"],
    problem: "The event required a unified digital platform to manage registration, ticketing, scheduling, and on-site operations. Previous workflows were fragmented, highly manual, and carried significant operational risk during the event.",
    constraints: [
      "Fixed event date with no possibility of delay",
      "Non-technical stakeholders from multiple divisions",
      "High concurrency during peak registration and check-in",
      "Live operational dependency during the event days",
      "Limited development time and team capacity"
    ],
    keyDecisions: [
      {
        decision: "Separated public-facing information, registration flow, and internal operational tools into distinct systems.",
        tradeOff: "Increased initial coordination and integration complexity.",
        rationale: "Reduced risk of failure during live operations and allowed focused optimization per system."
      },
      {
        decision: "Prioritized system stability and operational clarity over feature completeness.",
        tradeOff: "Several non-critical features were postponed.",
        rationale: "Ensured the platform remained reliable during peak usage and live event execution."
      }
    ],
    approach: "Led product discovery and requirement definition (BRD/PRD), designed system flows and user journeys, coordinated cross-functional teams, and established QA and monitoring strategies to support live operations.",
    outcomes: [
      "Platform remained stable throughout the event period.",
      "Operational teams were able to manage registration, scheduling, and check-in without manual workarounds.",
      "Reduced on-site issues and faster decision-making during the event."
    ],
    reflection: "",
    images: [

    ]
  },
  {
    slug: "intibios-accounting-system",
    title: "Intibios Accounting System",
    year: "2024",
    duration: "12 months",
    shortDesc: "Led the development of a comprehensive accounting system, focusing on database architecture and system reliability.",
    badges: ["Database Design", "System Architecture", "QA", "Data Integration"],
    roles: ["IT Project Manager"],
    problem: "The need for a robust and integrated accounting system to manage financial data with high reliability and optimized performance[cite: 50, 51, 57].",
    constraints: [
      "Ensuring high data integrity for financial records [cite: 55]",
      "Tight delivery schedule for system optimization [cite: 57]",
      "Complex database architecture requirements [cite: 51]"
    ],
    keyDecisions: [
      {
        decision: "Implemented comprehensive database design and system architecture from the ground up[cite: 51].",
        tradeOff: "Required significant upfront time for design before development could begin.",
        rationale: "Ensures long-term system scalability and data reliability for financial operations."
      }
    ],
    approach: "Managed the full application development lifecycle, designed user workflows, and implemented rigorous test scenarios to ensure system compliance[cite: 52, 53].",
    outcomes: [
      "Delivered project on-time with optimized system performance[cite: 57].",
      "Established stable data integration and reliability protocols[cite: 55].",
      "Completed comprehensive user documentation for seamless transition[cite: 56]."
    ],
    reflection: "Focusing on architectural integrity at the start of a financial project significantly reduces risks during the data integration phase.",
    images: []
  },
  {
    slug: "crm-pm-system",
    title: "Customer Relationship & Project Management System",
    year: "2025",
    duration: "18 months",
    shortDesc: "Streamlined business workflows using Agile methodologies and Kanban tracking to improve stakeholder engagement.",
    badges: ["Agile", "Kanban", "Product Requirements", "Stakeholder Management"],
    roles: ["IT Project Manager"],
    problem: "Managing complex end-to-end project workflows and prioritizing high-impact change requests from multiple stakeholders[cite: 61, 62].",
    constraints: [
      "Frequent change requests requiring strategic impact analysis [cite: 62]",
      "Maintaining continuous backlog optimization in a fast-paced environment [cite: 64]"
    ],
    keyDecisions: [
      {
        decision: "Implemented Kanban workflow tracking and performance monitoring[cite: 65].",
        tradeOff: "Required a cultural shift in how the team visualized and moved tasks.",
        rationale: "Improved transparency and allowed for proactive issue management to ensure timely delivery[cite: 66]."
      }
    ],
    approach: "Developed BRD and PRD, facilitated sprint planning, and coordinated cross-functional communication using Agile methodologies[cite: 61, 63, 64].",
    outcomes: [
      "Ensured timely delivery through proactive issue management[cite: 66].",
      "Improved business impact by strategic prioritization of features[cite: 62].",
      "Enhanced team collaboration through structured sprint and backlog management[cite: 64]."
    ],
    reflection: "Agile isn't just about speed; it's about the transparency provided by tools like Kanban that builds stakeholder trust.",
    images: []
  },
  {
    slug: "tiketku",
    title: "Tiketku",
    year: "2025",
    duration: "Ongoing",
    shortDesc: "Developing a competitive event ticketing platform with integrated KYC and a multi-stream revenue model.",
    badges: ["Product Strategy", "Market Analysis", "KYC Integration", "Revenue Modeling"],
    roles: ["Product Manager"],
    problem: "Entering a competitive ticketing market requires a strong differentiation strategy and a secure, scalable onboarding process for merchants[cite: 85, 89].",
    constraints: [
      "High security standards for merchant KYC verification [cite: 89]",
      "Balancing multiple revenue streams without impacting user experience [cite: 91]"
    ],
    keyDecisions: [
      {
        decision: "Designed a comprehensive revenue model including commissions, subscriptions, and advertising[cite: 91].",
        tradeOff: "Increased complexity in financial tracking and merchant tiers.",
        rationale: "Ensures sustainable product growth and competitive positioning in the market."
      }
    ],
    approach: "Defined product vision, shaped end-to-end user journeys (from registration to check-in), and managed the product backlog across core modules[cite: 85, 86, 90].",
    outcomes: [
      "Developed a unique value proposition and differentiation strategy[cite: 85].",
      "Successfully assessed and integrated third-party KYC providers[cite: 89].",
      "Aligned internal objectives with merchant and end-user expectations[cite: 95]."
    ],
    reflection: "A product's success in a crowded market depends as much on its business model as it does on its technical features.",
    images: []
  },
  {
    slug: "tiketku-tourism",
    title: "Tiketku (Tourism & Event Platform)",
    year: "2025",
    duration: "Ongoing",
    shortDesc: "A competitive digital ticketing and merchant management platform designed to revitalize tourism and event ecosystems.",
    badges: ["Product Strategy", "KYC Verification", "Revenue Modeling", "Tourism Technology"],
    roles: ["Product Manager"],
    problem: "Developing a scalable and secure platform that differentiates itself in the competitive ticketing market while ensuring trust through merchant verification.",
    constraints: [
      "Designing a robust KYC (Know Your Customer) process for merchant onboarding",
      "Balancing a multi-stream revenue model (commissions, subscriptions, ads)",
      "Ensuring a seamless user journey from event discovery to venue check-in"
    ],
    keyDecisions: [
      {
        decision: "Integrated third-party KYC providers for merchant verification during onboarding.",
        tradeOff: "Added external dependency and integration complexity.",
        rationale: "Ensured platform security and trust, which are critical for high-value tourism and event transactions."
      },
      {
        decision: "Developed a hybrid revenue model combining ticket fees, merchant subscriptions, and advertising.",
        tradeOff: "Increased complexity in financial reporting and merchant tier management.",
        rationale: "Ensured long-term financial sustainability and diverse income streams for the platform."
      }
    ],
    approach: "Developed product vision and differentiation strategy, managed the product backlog, and shaped the end-to-end user journey across core modules[cite: 85, 86, 90].",
    outcomes: [
      "Defined a clear competitive differentiation strategy.",
      "Designed a complete merchant onboarding and verification system[cite: 89].",
      "Created a comprehensive revenue model for sustainable product growth.",
      "Coordinated cross-functional teams to align delivery with business goals."
    ],
    reflection: "Managing a multi-stakeholder platform taught me that a product's competitive edge lies in the balance between rigorous security (KYC) and a frictionless user experience.",
    images: []
  },
  {
    slug: "financial-converter",
    title: "Financial Converter",
    year: "2025",
    duration: "Ongoing",
    shortDesc: "Automating e-statement conversion into structured Excel/CSV formats to streamline financial reporting[cite: 75].",
    badges: ["Product Vision", "MVP Development", "User Analysis", "UI/UX Design"],
    roles: ["Product Manager"],
    problem: "Manual conversion of e-statements into structured data was a major pain point for users, leading to inefficiency and potential errors[cite: 75, 76].",
    constraints: [
      "Strict data accuracy for financial formatting [cite: 75]",
      "Focusing on a lean MVP for initial release [cite: 77]",
      "Handling various bank e-statement formats"
    ],
    keyDecisions: [
      {
        decision: "Owned and prioritized the product backlog specifically focusing on MVP features[cite: 77].",
        tradeOff: "Postponed advanced automation features for later phases.",
        rationale: "Ensured a faster time-to-market by solving the core pain point first[cite: 82]."
      }
    ],
    approach: "Defined product vision, conducted user need analysis, and created detailed BRD/PRD to guide the development team[cite: 75, 76, 78].",
    outcomes: [
      "Successfully translated user pain points into actionable product features[cite: 76].",
      "Delivered a working prototype through coordinated cross-functional effort[cite: 81].",
      "Established initial functional testing protocols before QA submission[cite: 83]."
    ],
    reflection: "Focusing on the MVP allowed the team to validate the core value proposition of automating manual financial workflows quickly.",
    images: []
  },
  {
    slug: "leased-management-system",
    title: "Leased Management System (LMS)",
    year: "2023",
    duration: "4 months",
    shortDesc: "Defined requirements for lease financing and power backup workflows within a Scrum framework.",
    badges: ["Scrum", "Requirement Gathering", "Technical Documentation", "UAT"],
    roles: ["System Analyst"],
    problem: "Need for precise requirement gathering and technical documentation for complex lease financing and power backup workflows[cite: 101, 102].",
    constraints: [
      "Strict adherence to Scrum events (Daily Standup, Sprint Planning) [cite: 103]",
      "Managing tasks across multiple tracking tools like Sentry and QA Touch [cite: 105]",
      "Ensuring system compliance with defined acceptance criteria [cite: 104]"
    ],
    keyDecisions: [
      {
        decision: "Defined granular tasks based on acceptance criteria and user stories in issue tracking tools[cite: 105, 107].",
        tradeOff: "Required intensive documentation of meetings and progress tracking[cite: 104, 106].",
        rationale: "To ensure precise project specifications and seamless knowledge transfer[cite: 27, 28]."
      }
    ],
    approach: "Assisted the Product Owner in defining requirements, participated in Scrum events, and conducted client meetings for requirement gathering[cite: 101, 103].",
    outcomes: [
      "Successful completion of UAT with high user satisfaction[cite: 29, 108].",
      "Creation of refined technical documentation supporting system deliverables[cite: 27, 28].",
      "Efficient task management and issue history logging[cite: 105, 106]."
    ],
    reflection: "Participating in Scrum events taught me that precise task definition based on acceptance criteria is the backbone of sprint efficiency[cite: 26, 107].",
    images: []
  },
  {
    slug: "hospital-management-system",
    title: "Hospital Management Information System",
    year: "2022",
    duration: "5 months",
    shortDesc: "Supported hospital information system development through comprehensive system design and pharmacy workflow analysis.",
    badges: ["MySQL", "Database Structure", "System Design", "Requirement Analysis"],
    roles: ["System Analyst"],
    problem: "The need for efficient data management and accurate stock reconciliation within a hospital pharmacy setting[cite: 111, 112].",
    constraints: [
      "Coordinating with developers for seamless system implementation [cite: 112]",
      "Designing complex database structures in MySQL for efficient data management [cite: 111]",
      "Gathering requirements from diverse stakeholders including pharmacists [cite: 111]"
    ],
    keyDecisions: [
      {
        decision: "Designed specific system workflows and database structures in MySQL for pharmacy data[cite: 111].",
        tradeOff: "Focused heavily on back-end accuracy over front-end customization[cite: 111].",
        rationale: "To ensure accurate stock reconciliation and transaction tracking[cite: 112]."
      }
    ],
    approach: "Conducted stakeholder requirement gathering, designed database structures, and defined test scenarios for transaction tracking[cite: 111, 112].",
    outcomes: [
      "Successful implementation of stock reconciliation and transaction tracking features[cite: 112].",
      "Delivery of technical documentation and progress reports to the PM[cite: 113].",
      "Improved pharmacy workflow efficiency through structured system design[cite: 33, 111]."
    ],
    reflection: "Working on hospital systems emphasized that system design must prioritize data integrity for mission-critical operations[cite: 33, 111].",
    images: []
  },
  {
    slug: "town-watch-semeru",
    title: "Town Watch Semeru Mobile App",
    year: "2022",
    duration: "28 months",
    shortDesc: "A disaster mitigation mobile application built with a focus on human-centered design and user research.",
    badges: ["Human-Centered Design", "User Research", "Usability Evaluation", "Mobile App"],
    roles: ["Product Designer", "Researcher"],
    problem: "The absence of a high-usability disaster information sharing platform for community service students and locals[cite: 116].",
    constraints: [
      "High performance indicators required for emergency use [cite: 119]",
      "Identifying critical needs through in-depth user research [cite: 116]",
      "Applying iterative design reviews in a complex user experience challenge [cite: 116]"
    ],
    keyDecisions: [
      {
        decision: "Applied a human-centered design approach with iterative user testing and persona mapping[cite: 116].",
        tradeOff: "Extended the development timeline for comprehensive usability evaluation[cite: 119].",
        rationale: "To ensure maximum effectiveness and efficiency during incident reporting[cite: 116, 119]."
      }
    ],
    approach: "Developed business requirements, conducted user research, created personas/journey maps, and designed the UI for incident reporting[cite: 116].",
    outcomes: [
      "Achieved an Overall Usability Score of 91.91%[cite: 119].",
      "Achieved 98.12% Effectiveness and 93.76% Efficiency ratings[cite: 119].",
      "Refined application usability through iterative design reviews[cite: 116]."
    ],
    reflection: "This project proved that in disaster mitigation, usability metrics directly correlate to the effectiveness of incident reporting[cite: 116, 119].",
    images: []
  },
  {
    slug: "jasain",
    title: "JASAIN",
    year: "2021",
    duration: "1 month",
    shortDesc: "Conceptualized an on-demand service platform connecting users with local handyman services.",
    badges: ["Market Analysis", "Conceptual Design", "UI Design", "Product Strategy"],
    roles: ["Product Designer", "Market Researcher"],
    problem: "There was a critical market gap in local handyman service accessibility and consumer pain points in finding reliable, on-demand home repair services[cite: 122, 123].",
    constraints: [
      "Identifying reliable service delivery models for localized markets [cite: 124]",
      "Ensuring simplicity and transparency in the user interface for diverse users [cite: 125]",
      "Balancing logistics and e-commerce platform models [cite: 124]"
    ],
    keyDecisions: [
      {
        decision: "Conceptualized an end-to-end service platform model similar to logistics platforms[cite: 124, 125].",
        tradeOff: "Focused on a specialized niche (handyman) rather than a general service marketplace.",
        rationale: "To solve the specific pain point of reliability and accessibility in home repairs[cite: 123]."
      }
    ],
    approach: "Analyzed consumer pain points, explored potential service delivery models, and designed a user interface focusing on simplicity and transparency[cite: 123, 124, 125].",
    outcomes: [
      "Defined a clear value proposition for local handyman services[cite: 123, 125].",
      "Created a high-fidelity UI design focused on user trust and ease of use[cite: 125].",
      "Developed a comprehensive platform concept from user request to service delivery[cite: 125]."
    ],
    reflection: "Identifying market gaps requires deep empathy with consumer pain points; simplicity in UI is key when bridging digital platforms with manual local services.",
    images: []
  },
  {
    slug: "your-guide",
    title: "Your Guide",
    year: "2022",
    duration: "9 months",
    shortDesc: "Strategic planning and UI/UX design for an innovative Indonesian tourism technology platform.",
    badges: ["Market Analysis", "Figma", "Business Model Canvas", "Value Proposition"],
    roles: ["Product Strategist", "UI/UX Designer"],
    problem: "Identified critical gaps in tourism information and service accessibility within the Indonesian tourism technology landscape[cite: 126, 127].",
    constraints: [
      "Differentiating features from established existing solutions [cite: 129]",
      "Utilizing strategic frameworks for market-driven conceptualization [cite: 132, 133]",
      "Aligning unmet market needs with a unique value proposition [cite: 128]"
    ],
    keyDecisions: [
      {
        decision: "Utilized Value Proposition Canvas and Business Model Canvas for strategic planning[cite: 132].",
        tradeOff: "Focused heavily on the research and strategic phase before full-scale development.",
        rationale: "To ensure the product-market fit in a competitive tourism technology landscape[cite: 132, 133]."
      }
    ],
    approach: "Conducted market analysis, utilized strategic planning frameworks, and created UI/UX designs using Figma based on coursework research[cite: 127, 132, 133].",
    outcomes: [
      "Identified unmet market needs to develop a unique value proposition[cite: 128].",
      "Designed innovative features to differentiate from current tourism apps[cite: 129].",
      "Completed a market-driven product conceptualization and high-fidelity design[cite: 133]."
    ],
    reflection: "Strategic frameworks like the Business Model Canvas are essential to transform raw market data into a viable and differentiated product concept.",
    images: []
  },
  {
    slug: "sporthive",
    title: "Sporthive",
    year: "2024",
    duration: "1 month",
    shortDesc: "Developed a strategic roadmap and managed requirements for a sports networking and venue booking app.",
    badges: ["Product Roadmap", "Agile", "Cross-functional Coordination", "Requirement Management"],
    roles: ["Product Manager"],
    problem: "Users faced significant pain points in sports team formation and venue booking processes[cite: 134, 136].",
    constraints: [
      "Managing requirements across UI/UX, frontend, backend, and DevOps teams [cite: 139]",
      "Coordinating agile development methodologies within a tight timeframe [cite: 140]",
      "Prioritizing features for sports community interaction challenges [cite: 141]"
    ],
    keyDecisions: [
      {
        decision: "Developed a comprehensive project workflow to ensure efficient team collaboration[cite: 141].",
        tradeOff: "Required strict adherence to the project roadmap and prioritization[cite: 138, 139].",
        rationale: "To streamline application development across multiple technical departments[cite: 140, 141]."
      }
    ],
    approach: "Conducted market research, developed a strategic roadmap, and managed product requirements using agile methodologies[cite: 135, 138, 140].",
    outcomes: [
      "Created a strategic product roadmap for competition management and networking[cite: 138].",
      "Successfully prioritized features across cross-functional teams[cite: 139].",
      "Streamlined development through a user-centric approach to community interaction[cite: 141]."
    ],
    reflection: "In a multi-team environment, a clear project workflow and a well-prioritized roadmap are the most effective tools for a Product Manager to ensure alignment.",
    images: []
  }
];