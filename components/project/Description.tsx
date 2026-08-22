
type Props = {
    text: string[];
};

export default function Description({ text }: Props) {
    return (
        <section className="w-400 mx-auto py-10 border-b-2 border-[#d3d3d3]">
            <h1 className="font-headings font-bold text-2xl mb-8 tracking-wider">DESCRIPTION</h1>
            <div className="p-6 flex flex-col gap-5 bg-gradient-to-b from-[#d3d3d3] via-[#ebebeb] to-white rounded-s">
                {text.map((paragraph => {
                    return (
                        <p key={paragraph} className="font-outfit text-xl">{paragraph}</p>
                    )
                }))}
            </div>
        </section>
    );
}