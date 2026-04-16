import Image from "next/image";

type ButtonWithIconProps = {
    text: string;
    icon?: string;
    iconPosition?: "left" | "right";
    className?: string;
    iconWidth?: number;
    iconHeight?: number;
    onClick?: () => void; // ✅ qo‘shildi
};

function ButtonWithIcon({
    text,
    icon,
    iconPosition = "left",
    className = "",
    iconWidth = 10,
    iconHeight = 10,
    onClick, // ✅ qabul qilindi
}: ButtonWithIconProps) {
    return (
        <button
            onClick={onClick} // ✅ ishlaydi
            className={`bg-black text-white rounded-[5px] py-1 px-3 flex items-center gap-2 cursor-pointer transition-all duration-300 hover:bg-gray-800 hover:scale-[1.03] active:scale-95 ${className}`}
        >
            {iconPosition === "left" && icon && (
                <Image
                    src={icon}
                    alt="icon"
                    width={iconWidth}
                    height={iconHeight}
                />
            )}

            <span>{text}</span>

            {iconPosition === "right" && icon && (
                <Image
                    src={icon}
                    alt="icon"
                    width={iconWidth}
                    height={iconHeight}
                />
            )}
        </button>
    );
}

export default ButtonWithIcon;