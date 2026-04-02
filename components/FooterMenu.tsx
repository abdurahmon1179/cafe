type FooterColumnProps = {
    title: string;                    
    items: string[];                  
    className?: string;
};

function FooterColumn({
    title,
    items,
    className = "",
}: FooterColumnProps) {
    return (
        <div className={` ${className}`}>
            <h3 className="text-[25px] mb-3">
                {title}
            </h3>

            <div className="space-y-1.75">
                {items.map((item, index) => (
                    <p
                        key={index}
                        className="pb-1.75 cursor-pointer last:pb-0"
                    >
                        {item}
                    </p>
                ))}
            </div>
        </div>
    );
}

export default FooterColumn;