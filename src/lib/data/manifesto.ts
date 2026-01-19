export interface Manifesto {
    number: string;
    title: string;
    body: string;
}

export const manifesto: Manifesto[] = [
    {
        number: "01",
        title: "Entropy is the default.",
        body: "Left unattended, every system drifts toward confusion—requirements blur, decisions stall, ownership fades. Clarity does not happen naturally; it must be actively designed, defended, and maintained."
    },
    {
        number: "02",
        title: "Ambiguity is not the enemy.",
        body: "Unclear inputs are inevitable. Waiting for perfect information is a decision to delay. The work begins by making ambiguity visible, discussable, and actionable."
    },
    {
        number: "03",
        title: "Structure creates momentum.",
        body: "Structure is not bureaucracy. It is what allows teams to move without friction. Clear roles, clear boundaries, and clear decisions turn effort into progress."
    },
    {
        number: "04",
        title: "Constraints sharpen decisions.",
        body: "Time, budget, and technical limits are not blockers—they are design inputs. Good decisions emerge when trade-offs are explicit and owned."
    },
    {
        number: "05",
        title: "Subtraction is a strategic act.",
        body: "Every feature added carries a cost in complexity. Saying no is not resistance—it is commitment to what actually matters."
    },
    {
        number: "06",
        title: "Systems are built for reality.",
        body: "Products must survive real users, real traffic, real deadlines, and real failures. A system that only works on paper is already broken."
    },
    {
        number: "07",
        title: "Alignment precedes execution.",
        body: "Speed without alignment creates rework. Decisions scale only when stakeholders share the same understanding of the problem, the goal, and the constraints."
    },
    {
        number: "08",
        title: "Delivery is a responsibility.",
        body: "Shipping is not the end of the work. Stability, reliability, and clarity after launch are part of the decision made at the start."
    },
    {
        number: "09",
        title: "Clarity is a practice.",
        body: "Clarity is revisited in every meeting, every document, and every trade-off. It is not about certainty, but about choosing deliberately under imperfect conditions."
    }
];
