import { codingProjectData } from "@/data/local-coding-project-data";
import Image from "next/image";
import Link from "next/link";

export default function CodingProjectsSection()  {
    return (
        <div className="py-10 border-b-2 border-[#d3d3d3]">
            <h1 className="font-headings font-bold text-2xl mb-8 tracking-wider">CODING PROJECTS</h1>
            <div className="flex flex-wrap gap-8 justify-between mx-2">
                {codingProjectData.map((project) => {
                    return (
                        <div key={project.id} className="group relative w-[700px] aspect-[16/9] overflow-hidden border-1 border-[#d3d3d3] rounded-s">
                            <Link href={`/codingProjects/${project.slug}`}>
                                <Image src={project.mainImage} alt={`${project.title} Image`} fill className="object-cover transition-transform duration-500 group-hover:scale-105"/>
                                <div className="absolute inset-0 flex flex-col justify-center items-center bg-black/50 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                                    <div className="flex flex-col w-2/3 justify-start text-[#fbf7f1]">
                                        <h2 className="font-headings text-3xl font-bold">
                                            {project.title}
                                        </h2>

                                        <p className="font-outfit mt-3">
                                            {project.description}
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}