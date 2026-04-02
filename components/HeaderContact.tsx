import Image from "next/image";

interface HeaderContactProps {
    icon: string;
    text: string;
    width?: number;
    height?: number;
}

function HeaderContact({ icon, text, width = 18, height = 18 }: HeaderContactProps) {
    return (
        <div className="flex items-center gap-3">
            <Image src={icon} alt="icon" width={width} height={height} />
            <p>{text}</p>
        </div>
    );
}

export default HeaderContact;