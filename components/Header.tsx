"use client";

import Image from "next/image";
import {Link} from "@/i18n/navigation"
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";

function Header() {
    const t = useTranslations();           
    const pathname = usePathname();

    const menuItems = [
        { key: "menu", href: "/menu" },
        { key: "news", href: "/news" },
        { key: "booking", href: "/booking" },
        { key: "about", href: "/about" },
        { key: "contact", href: "/contact" },
    ];

    return (
        <div className="flex items-center justify-between pb-20">
            <Image src="/logo.svg" alt="logo" width={100} height={40} />

            <ul className="flex items-center gap-10.5">
                {menuItems.map((item) => {
                    const isActive = pathname === item.href ||
                        pathname === `/${item.key}`;   

                    return (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                className={`text-[18px] cursor-pointer transition-colors duration-300 ${isActive
                                        ? "text-red-500 font-semibold"
                                        : "hover:text-gray-500"
                                    }`}
                            >
                                {t(item.key)}     
                            </Link>
                        </li>
                    );
                })}
            </ul>

            <div className="flex items-center gap-6.5">
                <Image
                    src="/like.svg"
                    alt="like"
                    width={24}
                    height={24}
                    className="cursor-pointer transition-transform duration-300 hover:scale-110"
                />
                <Image
                    src="/save.svg"
                    alt="save"
                    width={24}
                    height={24}
                    className="cursor-pointer transition-transform duration-300 hover:scale-110"
                />
            </div>
        </div>
    );
}

export default Header;