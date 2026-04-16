type InputProps = {
    type?: string;
    placeholder?: string;
    extraClass?: string;
    name?:string
};

function Input({
    type = "text",
    placeholder = "",
    extraClass = "",
    name = ""
}: InputProps) {
    return (
        <input
            name={name}
            type={type}
            placeholder={placeholder}
            className={`w-full bg-transparent outline-none border-b border-black text-black placeholder-[#585858] transition-all duration-300 focus:border-blue-500 focus:placeholder-gray-400 focus:pb-2 ${extraClass}`}
        />
    );
}

export default Input;