import CodingProjectsSection from "@/components/CodingProjectsSection";
import AudioProjectsSection from "@/components/AudioProjectsSection";
import SkillsSection from "@/components/SkillsSection";

export default function Home() {
  return (
    <div className="w-400 mx-auto">
      <section id="about-me" className="py-10 border-b-2 border-[#d3d3d3]">
        <h1 className="font-headings font-bold text-2xl mb-4 tracking-wider">ABOUT ME</h1>
        <p className="p-6 font-outfit text-xl bg-gradient-to-b from-[#d3d3d3] via-[#ebebeb] to-white rounded-s">
          Hello, I'm Manuel, an audio engineer and developer based in Hamburg, Germany. For the past eight years, 
          I've been working at a dubbing studio, where I record, edit, and mix audio for German-language versions of international feature films, TV series, and documentaries. 
          In this field, I'm always looking for new audio plug-ins to make rooms sound more natural or create unique-sounding vocal effects, 
          with the goal of matching the mix as closely as possible to the vision of the original. You can view some of movies and series I worked on at the bottom of the page.
          <br></br>
          <br></br>
          Driven by a desire for new challenges and the curiosity to learn something new, I started coding three years ago. 
          Since then, I've developed several personal projects, which you can explore on this site. 
          <br></br>
          <br></br>
          My main interests include music, movies, geography, playing the guitar, travelling and cooking.
          <br></br>
          <br></br>
          I also have an academic background in Earth Sciences, which sparked an interest in Geographic Information Systems and creating interactive digital maps with QGIS and ArcGIS. 
          <br></br>
          <br></br>
          Looking ahead, I want to continue developing my coding skills and pursue a career as a professional developer, particularly in a media or geoinformatics environment. 
          Working with a team on interesting and meaningful projects would be a very rewarding opportunity.
          <br></br>
          <br></br>
          I'm always interested in connecting with other developers for collaboration, exchanging knowledge and sharing ideas.
          So, if you'd like to collaborate or have an idea for one of my projects, feel free to contact me.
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
