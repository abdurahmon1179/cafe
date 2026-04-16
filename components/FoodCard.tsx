import Image from "next/image";

type FoodCardProps = {
    extraClass?: string;
    title: string;
    description: string;
    price: string | number;
    image: string;
    likeIcon?: string;
    cartIcon?: string;
};

function FoodCard({
    extraClass = "",
    title,
    description,
    price,
    image,
    likeIcon = "/likefood.svg",
    cartIcon = "/cart.svg",
}: FoodCardProps) {
    return (
        <div
            className={`w-65.75 h-77.5 bg-linear-to-b from-white/40 to-white/40 rounded-[38px] relative px-4.5 flex flex-col ${extraClass}`}
        >
            <Image
                src={image && !image.includes("null") ? image : "/no-image.png"}
                alt={title}
                className="absolute -top-15 left-1/2 -translate-x-1/2"
                width={214}
                height={199}
            />

            <div className="pt-35 flex items-center justify-between">
                <p className="text-[20px]">{title}</p>
                <Image style={{ width: "auto", height: "auto" }} src={likeIcon} alt="like" width={30} height={30} />
            </div>

            <p className="pt-1 text-[13px]">{description}</p>

            <div className="flex items-center justify-between mt-auto pb-4">
                <p className="text-[24px]">${price}</p>
                <Image style={{ width: "auto", height: "auto" }} src={cartIcon} className="cursor-pointer" alt="cart" width={30} height={30} />
            </div>
        </div>
    );
}

export default FoodCard;