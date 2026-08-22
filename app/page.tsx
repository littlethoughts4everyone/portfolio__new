import CodingProjectsSection from "@/components/CodingProjectsSection";
import AudioProjectsSection from "@/components/AudioProjectsSection";
import SkillsSection from "@/components/SkillsSection";

export default function Home() {
  return (
    <div className="w-400 mx-auto">
      <section id="about-me" className="py-10 border-b-2 border-[#d3d3d3]">
        <h1 className="font-headings font-bold text-2xl mb-4 tracking-wider">ABOUT ME</h1>
        <p className="p-6 font-outfit text-xl bg-gradient-to-b from-[#d3d3d3] via-[#ebebeb] to-white rounded-s">
          Hello, I'm Manuel, an audio engineer and developer based in Hamburg, Germany. For the past eight years I've been working at a dubbing studio, 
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
          I recently started working on my own music database website, which focuses on the lyrical content and trivia 
          behind songs from a wide range of bands and artists. Its goal is to help users discover songs that match 
          specific themes and moods, making it easier to create unique playlists or find suitable music for events, films, advertisment and more. 
          <br></br>
          <br></br>
          Looking ahead, I want to continue developing my coding skills and pursue a career as a professional developer, working with a team on interesting and meaningful projects. 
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
