export interface ExperienceItem {
    role: string;
    company: string;
    period: string;
    description: string;
}

export const experience: ExperienceItem[] = [
    {
        role: "Project Manager",
        company: "PT Viscus Media Dharma.",
        period: "02/2024 — Present",
        description: "Leading end-to-end delivery of digital products across event platforms, ticketing systems, and internal business tools. Involved in product discovery, requirement definition (BRD/PRD), system design, stakeholder alignment, risk management, and quality assurance. Ensuring stability under real-world operational pressure."
    },
    {
        role: "System Analyst",
        company: "PT Javan Cipta Solusi",
        period: "11/2023 — 02/2024",
        description: "Collaborated with Product Owners and enterprise stakeholders to translate complex business needs into clear, actionable system requirements, while working within Agile delivery environments."
    },
    {
        role: "System Analyst Intern",
        company: "PT Disty Teknologi Indonesia",
        period: "02/2022 - 07/2022",
        description: "Supported hospital information system development through workflow analysis, requirement documentation, and system design—grounding early experience in mission-critical environments."
    },
    {
        role: "Laboratory Assistant",
        company: "FILKOM, Brawijaya University",
        period: "02/2022 - 06/2022",
        description: "Assisted in teaching undergraduate Information Security courses, focusing on security fundamentals, threat awareness, and disciplined system thinking, while evaluating coursework and supporting knowledge transfer."
    }
];
