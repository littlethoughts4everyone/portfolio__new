import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    return (
      <footer id="contact">
        <div className="flex w-400 mx-auto my-2 justify-between items-end">
            <p>&copy; 2026 Manuel Weiher</p>
            <div className="flex flex-col">
                <h4 className="font-black mb-2">Contact:</h4>
                <div className="flex gap-4">
                    <Link href="https://linkedin.com/in/manuel-weiher-2883b815a" target="_blank"><Image src="/images/logos/linked-in-icon.png" alt="linkedin-icon" width={50} height={50} className="transition duration-700 ease-in hover:border-2"/></Link>
                    <Link href="https://github.com/littlethoughts4everyone" target="_blank"><Image src="/images/logos/github-icon.png" alt="github-icon" width={50} height={50} className="transition duration-700 ease-in hover:border-2"/></Link>
                    <Link href="mailto:weiher.manuel@gmail.com"><Image src="/images/logos/gmail-icon.png" alt="gmail-icon" width={50} height={50} className="transition duration-700 ease-in hover:border-2"/></Link>
                </div>
            </div>
        </div>
      </footer>
    )
}