type SelectProps = {
    options: { value: string; label: string }[];
    placeholder?: string;
    extraClass?: string;
    name?:string;
};

function Select({
    options,
    placeholder = "Tanlang...",
    extraClass = "",
    name = "",
}: SelectProps) {
    return (
        <div className={`relative w-full ${extraClass}`}>
            <select
                name={name}
                defaultValue=""
                className="w-full bg-transparent outline-none border-b border-black text-black pb-1 cursor-pointer appearance-none"
            >
                <option value="" disabled style={{ color: "#585858" }}>
                    {placeholder}
                </option>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>

            <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2">
                <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="black"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M19 9l-7 7-7-7" />
                </svg>
            </div>
        </div>
    );
}

export default Select;