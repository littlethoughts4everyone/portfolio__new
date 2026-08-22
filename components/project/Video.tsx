
type Props = {
    video: string;
};

export default function Video({ video }: Props) {
    if (video) {
        return (
            <section className="w-400 mx-auto py-10 border-b-2 border-[#ebebeb]">
                <h1 className="font-headings font-bold text-2xl mb-8 tracking-wider">VIDEO</h1>
                <video
                src={video}
                controls
                className="w-7xl mx-auto border-1 border-[#d3d3d3] rounded-s"
                />
            </section>
        );
    };
}