import Image from "next/image";

type Props = {
    title: string;
    heroImage: string;
};

export default function ProjectHero({
    title,
    heroImage,
}: Props) {
    return (
        <section className="relative h-[600px]">
            <Image
                src={heroImage}
                alt={title}
                fill
                className="object-cover"
            />

            <div className="absolute inset-0 bg-black/60 flex justify-center">
                <h1 className="bottom-16 left-16 text-8xl text-[#fbf7f1] font-headings font-bold tracking-wider mt-30">
                    {title}
                </h1>
            </div>
        </section>
    );
}