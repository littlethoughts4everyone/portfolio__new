import Link from "next/link"

export default function Header() {
    return (
        <header>
            <nav className="flex justify-between items-center w-400 h-24 mx-auto border-b-2 border-[#ebebeb]">
                <h2 id="name" className="w-1/4 font-headings font-black text-4xl">Manuel Weiher</h2>
                <ul className="flex w-3/4 mt-2 justify-between items-center font-headings font-bold text-2xl tracking-wider uppercase">
                    <li className="p-2 border-2 border-transparent transition duration-500 ease-in-out hover:border-[#341f16]"><Link href="/#about-me">About Me</Link></li>
                    <li className="p-2 border-2 border-transparent transition duration-500 ease-in-out hover:border-[#341f16]"><Link href="/#coding-projects">Coding Projects</Link></li>
                    <li className="p-2 border-2 border-transparent transition duration-500 ease-in-out hover:border-[#341f16]"><Link href="/#audio-projects">Audio Projects</Link></li>
                    <li className="p-2 border-2 border-transparent transition duration-500 ease-in-out hover:border-[#341f16]"><Link href="/#skills">Skills</Link></li>
                    <li className="p-2 border-2 border-transparent transition duration-500 ease-in-out hover:border-[#341f16]"><Link href="/#contact">Contact</Link></li>
                </ul>
            </nav>
        </header>
    )
}