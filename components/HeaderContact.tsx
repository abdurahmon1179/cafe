import Image from "next/image";

interface HeaderContactProps {
    icon: string;
    text: string;
    type?: "phone" | "email";
    width?: number;
    height?: number;
}

function HeaderContact({
    icon,
    text,
    type = "phone",
    width = 18,
    height = 18,
}: HeaderContactProps) {
    const href =
        type === "phone"
            ? `tel:${text}`
            : `mailto:${text}`;

    return (
        <a
            href={href}
            className="
                flex items-center gap-3 cursor-pointer
                transition-all duration-200
                hover:opacity-70
                active:scale-95
            "
        >
            <Image src={icon} alt="icon" width={width} height={height} />
            <p className="transition-colors duration-200 hover:text-blue-500">
                {text}
            </p>
        </a>
    );
}

export default HeaderContact;