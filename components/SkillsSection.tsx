import { skillData } from "@/data/local-skillset-data";
import Image from "next/image";

export default function SkillsSection() {
    
    return(
        <div className="py-10 flex justify-between border-b-2 border-[#d3d3d3]">
            <div className="w-1/2">
                <h1 className="font-headings font-bold text-2xl mb-8 tracking-wider">CODING SKILLS</h1>
                <div className="flex flex-wrap justify-start gap-5">
                    {skillData[0].skills.map((skill) => {
                        return (
                            <div key={skill.id} className=" relative w-[100px] h-[100px]">
                                <Image src={skill.logo} alt={skill.title} fill className="object-contain self-start"/>
                            </div>
                        )
                    })}
                </div>
            </div>
            <div className="w-1/2">
                <h1 className="font-headings font-bold text-2xl mb-8 tracking-wider">AUDIO SKILLS</h1>
                <div className="flex flex-wrap justify-start gap-5">
                    {skillData[1].skills.map((skill) => {
                        return (
                            <div key={skill.id} className=" relative w-[175px] h-[100px]">
                                <Image src={skill.logo} alt={skill.title} fill className="object-contain"/>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}