
export default function Header() {
    return (
        <header>
            <nav className="flex justify-between items-center w-400 h-24 mx-auto border-b-2 border-[#ebebeb]">
                <h2 id="name" className="w-1/4 font-headings font-black text-4xl">Manuel Weiher</h2>
                <ul className="flex w-3/4 mt-2 justify-between items-center font-headings font-bold text-2xl tracking-wider uppercase">
                    <li className="p-2 border-2 border-transparent transition duration-500 ease-in-out hover:border-[#341f16]"><a href="#about-me">About Me</a></li>
                    <li className="p-2 border-2 border-transparent transition duration-500 ease-in-out hover:border-[#341f16]"><a href="#coding-projects">Coding Projects</a></li>
                    <li className="p-2 border-2 border-transparent transition duration-500 ease-in-out hover:border-[#341f16]"><a href="#audio-projects">Audio Projects</a></li>
                    <li className="p-2 border-2 border-transparent transition duration-500 ease-in-out hover:border-[#341f16]"><a href="#skills">Skills</a></li>
                    <li className="p-2 border-2 border-transparent transition duration-500 ease-in-out hover:border-[#341f16]"><a href="#contact">Contact</a></li>
                </ul>
            </nav>
        </header>
    )
}