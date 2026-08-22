import Image from "next/image";

type Props = {
    gallery: string[];
};

export default function Gallery({ gallery }: Props) {
    return (
        <section className="w-400 mx-auto py-10 border-b-2 border-[#d3d3d3]">
            <h1 className="font-headings font-bold text-2xl mb-8 tracking-wider">GALLERY</h1>
            <div className="flex flex-wrap justify-around gap-6">
                {gallery.map((image) => (
                    <Image
                        key={image}
                        src={image}
                        width={700}
                        height={440}
                        alt="website-image"
                        className="border-1 border-[#d3d3d3] rounded-s"
                    />
                ))}
            </div>
        </section>
    );
}