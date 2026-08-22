import { notFound } from "next/navigation";
import { codingProjectData } from "@/data/local-coding-project-data";
import ProjectHero from "@/components/project/ProjectHero";
import Description from "@/components/project/Description";
import Gallery from "@/components/project/Gallery";
import Video from "@/components/project/Video";

type Props = {
    params: Promise<{
        slug: string;
    }>;
};

export default async function ProjectPage({ params }: Props) {
    const { slug } = await params;

    const project = codingProjectData.find(
        project => project.slug === slug
    );

    if (!project) {
        notFound();
    }

    return (
        <>
            <ProjectHero
                title={project.title}
                heroImage={project.mainImage}
            />
            <Description
                text={project.text} 
            />
            <Gallery 
                gallery={project.gallery}
            />
            <Video 
                video={project.video}
            />
        </>
    );
}