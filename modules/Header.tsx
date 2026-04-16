'use client';

import ButtonWithIcon from '@/components/Button';
import HeaderContact from '@/components/HeaderContact';
import LanguageSelector from '@/components/LanguageSelect';
import { useTranslations } from 'next-intl';
import { Link } from "@/i18n/navigation"
import { deleteCookie, getCookie, useCookiesNext } from 'cookies-next';
import { useState } from 'react';
import { redirect } from 'next/navigation';

function Header() {
    const user = getCookie("user")
    const [open, setOpen] = useState(false);

    const handleLogout = () => {
        deleteCookie("user")
        redirect('/register')
    };  

    const t = useTranslations();

    return (
        <div className="containers pt-3.25 flex items-center justify-between pb-11">
            <div className="flex items-center gap-6.75">
                <HeaderContact
                    icon="/call.svg"
                    text="+99890758383833"
                    type="phone"
                />
                <HeaderContact
                    icon="/email.svg"
                    text="info@bmgsoft.com"
                    type="email"
                    width={19}
                    height={16}
                />
            </div>

            <div className="flex gap-8.75">
                <LanguageSelector />

                {user ? (
                    <div className="relative">
                        <ButtonWithIcon
                            text={user as string}
                            icon="/login.svg"
                            iconPosition="left"
                            onClick={() => setOpen(!open)}
                        />

                        {open && (
                            <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-lg p-2">
                                <button
                                    className="cursor-pointer w-full text-left px-3 py-2 hover:bg-gray-100"
                                    onClick={handleLogout}
                                >
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                ) : (
                    <Link href="/login">
                        <ButtonWithIcon
                            text={t("login")}
                            icon="/login.svg"
                            iconPosition="left"
                        />
                    </Link>
                )}
            </div>
        </div>
    )
}

export default Header