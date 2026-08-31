import CodingProjectsSection from "@/components/CodingProjectsSection";
import AudioProjectsSection from "@/components/AudioProjectsSection";
import SkillsSection from "@/components/SkillsSection";

export default function Home() {
  return (
    <div className="w-400 mx-auto">
      <section id="about-me" className="py-10 border-b-2 border-[#d3d3d3]">
        <h1 className="font-headings font-bold text-2xl mb-4 tracking-wider">ABOUT ME</h1>
        <p className="p-6 font-outfit text-xl bg-gradient-to-b from-[#d3d3d3] via-[#ebebeb] to-white rounded-s">
          Hello, I'm Manuel, an audio engineer and developer based in Hamburg, Germany. For the past eight years, I've been working at a dubbing studio, 
          where I record, edit and mix audio for German-language versions of international feature films, TV series and documentaries.
          <br></br>
          <br></br>
          Driven by a desire for new challenges and the curiosity to learn something new, I started coding three years ago. 
          Since then, I've developed several personal projects, which you can explore on this site. 
          <br></br>
          <br></br>
          My main interests include music, movies, geography, playing the guitar, travelling and cooking.
          <br></br>
          <br></br>
          I also have an academic background in Earth Sciences, which sparked my long-standing interest in geography and the natural world.
          I've recently started expanding my skills into GIS, learning QGIS and ArcGIS, because i have a strong interest in Geographic Information Systems and creating interactive digital maps. 
          I'm planning to start my own GIS project and explore how programming and geospatial technologies can be combined.
          If you're in a similar situation and would like to collaborate on a GIS project, feel free to contact me. I'm always open to sharing knowledge, learning together, and working on new ideas.
          <br></br>
          <br></br>
          Looking ahead, I want to continue developing my coding skills and pursue a career as a professional developer, particularly in the geospatial field. 
          Working with a team on interesting and meaningful projects involving infrastructure, environmental protection, climate-related applications, or logistics would be a very rewarding opportunity.
          I'm also always interested in connecting with other developers to exchange knowledge, share ideas, and potentially collaborate on new projects.
        </p>
      </section>
      <section id="coding-projects">
        <CodingProjectsSection />
      </section>
      <section id="audio-projects">
        <AudioProjectsSection />
      </section>
      <section id="skills">
        <SkillsSection />
      </section>
    </div>
  );
}
