import Image from "next/image";

type ButtonWithIconProps = {
    text: string;
    icon?: string;
    iconPosition?: "left" | "right";
    className?: string;
    iconWidth?: number;
    iconHeight?: number;
};

function ButtonWithIcon({
    text,
    icon,
    iconPosition = "left",
    className = "",
    iconWidth = 10,
    iconHeight = 10,
}: ButtonWithIconProps) {
    return (
        <button
            className={`bg-black text-white rounded-[5px] py-1 px-3 flex items-center gap-2 cursor-pointer ${className}`}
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