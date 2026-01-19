export interface Profile {
    name: string;
    role: string;
    location: string;
    headline: string;
    avatarUrl: string;
    focusAreas: string[];
    status: string;
}

export const profile: Profile = {
    name: "Ananda Dharma Wijaya",
    role: "Project Manager",
    location: "Yogyakarta",
    headline: "The Art of Decision Making.",
    avatarUrl: "/src/lib/assets/profile/profile_ananda_wijaya.webp",
    focusAreas: [
        "Product Strategy & Discovery",
        "Systems Thinking & Architecture Alignment",
        "Execution & Delivery Under Constraints",
        "Stakeholder Alignment & Communication",
    ],
    status: "Open for opportunities"
};
