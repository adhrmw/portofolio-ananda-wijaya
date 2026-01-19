export interface WorkCase {
    slug: string;
    title: string;
    year: string;
    duration: string;
    roles: string[];
    badges: string[];
    shortDesc: string;
    problem: string;
    constraints: string[];
}
export interface KeyDecision {
    decision: string;
    tradeOff: string;
    rationale: string;
}

export interface WorkCase {
    slug: string;
    title: string;
    year: string;
    duration: string;
    roles: string[];
    badges: string[];
    shortDesc: string;
    problem: string;
    constraints: string[];
    keyDecisions: KeyDecision[];
    approach: string;
    outcomes: string[];
    reflection?: string;
    images: {
        src: string;
        caption: string;
        intent: string;
    }[];
}
