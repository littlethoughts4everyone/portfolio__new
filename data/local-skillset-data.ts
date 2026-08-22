export const skillData: SkillCategory[] = [
    {
        title: "Coding",
        skills: [
            {
                id: 301,
                title: "React",
                logo: "/images/logos/react-icon.png"
            },
            {
                id: 3011,
                title: "NextJS",
                logo: "/images/logos/next-js-icon.png"
            },
            {
                id: 3012,
                title: "TypeScript",
                logo: "/images/logos/typescript-icon.webp"
            },
            {
                id: 302,
                title: "JavaScript",
                logo: "/images/logos/javascript-icon.png"
            },
            {
                id: 303,
                title: "Git",
                logo: "/images/logos/git-icon.png"
            },
            {
                id: 305,
                title: "HTML",
                logo: "/images/logos/html-icon.png"
            },
            {
                id: 306,
                title: "CSS",
                logo: "/images/logos/css-icon.png"
            },
            {
                id: 307,
                title: "TailwindCSS",
                logo: "/images/logos/tailwind-icon.jfif"
            },
            {
                id: 308,
                title: "Python",
                logo: "/images/logos/python-icon.png"
            },
        ]
    },
    {
        title: "Audio",
        skills: [
             {
                id: 401,
                title: "Nuendo",
                logo: "/images/logos/nuendo-logo.png"
            },
            {
                id: 402,
                title: "ProTools",
                logo: "/images/logos/pro-tools-logo.jpg"
            },
            {
                id: 403,
                title: "Logic Pro",
                logo: "/images/logos/apple-logic-pro-logo.jpg"
            },
            {
                id: 404,
                title: "iZotope Mixing and Restauration Tools",
                logo: "/images/logos/izotope-logo.png"
            },
        ]
    }
];

export type Skill = {
    id: number;
    title: string;
    logo: string;
};

export type SkillCategory = {
    title: string;
    skills: Skill[];
};