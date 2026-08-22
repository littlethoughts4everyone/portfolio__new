import { audioProjectData } from "@/data/local-audio-project-data";
import Image from "next/image";

export default function AudioProjectsSection() {

    const projects = [...audioProjectData, ...audioProjectData];

    return (
        <div className="py-10 border-b-2 border-[#ebebeb] overflow-hidden">
            <h1 className="font-headings font-bold text-2xl mb-8">DUBBING MIX & EDIT PROJECTS</h1>

            <div className="audio-carousel group">
                <div className="audio-carousel-track">
                    {projects.map((project, index) => (
                       <div key={`${project.id}-${index}`} className="audio-carousel-item">
                            <div className="group/poster relative w-full h-full overflow-hidden">

                                <Image
                                    src={project.image}
                                    alt={`${project.title} poster`}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover/poster:scale-105"
                                />

                                <div className="absolute inset-0 flex flex-col justify-center px-6 bg-black/60 opacity-0 transition-opacity duration-300 group-hover/poster:opacity-100">

                                    <h2 className="font-headings text-2xl font-bold text-white">
                                        {project.title}
                                    </h2>

                                    <p className="font-outfit my-2 text-s text-white">
                                        {project.description}
                                    </p>

                                   {project.link && (
                                        <a
                                            href={project.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="font-outfit mt-2 text-s text-[#f2be69]"
                                        >
                                            → Video Link
                                        </a>
                                    )}

                                </div>

                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}