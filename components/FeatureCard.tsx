import Image from "next/image";

type FeatureCardProps = {
    icon: string;           
    title: string;          
    description: string;    
    className?: string;     
};

function FeatureCard({
    icon,
    title,
    description,
    className = "",
}: FeatureCardProps) {
    return (
        <div className={`flex flex-col ${className}`}>
            <Image
                src={icon}
                alt=""
                className=""
                width={54}
                height={54}
/>

            <p className="text-[32px] py-2.5">
                {title}
            </p>

            <p className="w-87.5">   
                {description}
            </p>
        </div>
    );
}

export default FeatureCard;