import Image from "next/image";

type ReviewCardProps = {
    image: string;
    text: string;
    avatar: string;
    name: string;
    className?: string;
};

function ReviewCard({
    image,
    text,
    avatar,
    name,
    className = "",
}: ReviewCardProps) {
    return (
        <div className={`relative w-90 h-69.25 bg-linear-to-b from-white/40 to-white/40 rounded-[30px] pt-25 pb-4.75 pl-6.25 ${className}`}>

            <Image
                className="absolute -top-20"
                src={image}
                alt=""
                width={213}
                height={157}
            />

            <p className="pb-4.25">
                {text}
            </p>

            <span className="flex items-center gap-3.25">
                <Image
                    src={avatar}
                    alt=""
                    width={40}
                    height={40}
                />
                <p className="text-[18px]">{name}</p>
            </span>
        </div>
    );
}

export default ReviewCard;