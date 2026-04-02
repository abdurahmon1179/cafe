type InputProps = {
    type?: string;
    placeholder?: string;
    extraClass?: string;
};

function Input({
    type = "text",
    placeholder = "",
    extraClass = "",
}: InputProps) {
    return (
        <input
            type={type}
            placeholder={placeholder}
            className={`w-full bg-transparent outline-none border-b border-black text-black placeholder-[#585858] ${extraClass}`}
        />
    );
}

export default Input;   