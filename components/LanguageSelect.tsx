"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import { getCookie } from "cookies-next";
import Image from "next/image";
import { useEffect, useState } from "react";

interface LangType {
    code:string,
    label:string,
    flag:string
}

const languages = [
    { code: "ru", label: "Русский", flag: "/ru.svg" },
    { code: "uz", label: "O'zbekcha", flag: "/uz.svg" },
    { code: "en", label: "English", flag: "/en.svg" },
];

export default function LanguageSelector() {
    const router = useRouter()
    const pathname = usePathname()

    const [selected, setSelected] = useState<LangType>(languages[0]);
    const [open, setOpen] = useState(false);
    
    function handleChangeLang(lang:any){
        setSelected(lang)
        setOpen(false)
        router.push(pathname, {locale:lang.code})
    }

    useEffect(() => {
        const langCookie = getCookie("NEXT_LOCALE")
        if(langCookie){
            const findLang = languages.find(item => item.code == langCookie)
            setSelected(findLang as LangType);
        }
    },[])
    return (
        <div
            className="relative inline-block"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
        >
            <button
                className="flex items-center gap-2 px-3 py-2 rounded-md cursor-pointer"
            >
                <Image width={16} height={16} alt="flag" src={selected?.flag} />
                <span className="text-sm font-medium text-gray-800">{selected.label}</span>
                <svg
                    className={`w-4 h-4 text-gray-600 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {open && (
                <div className="absolute left-0 mt-1 w-40 bg-white rounded-md shadow-lg border border-gray-200 z-50 overflow-hidden">
                    {languages.map((lang) => (
                        <button
                            key={lang.code}
                            onClick={() => handleChangeLang(lang)}
                            className={`w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-800 hover:bg-gray-100 transition-colors
                ${selected.code === lang.code ? "bg-gray-50 font-semibold" : ""}`}
                        >
                            <Image width={16} height={16} alt="flag" src={lang.flag} />
                            <span>{lang.label}</span>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}