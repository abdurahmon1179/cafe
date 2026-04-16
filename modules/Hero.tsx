'use client';  

import Image from "next/image";
import ButtonWithIcon from "../components/Button";
import Header from "../components/Header";
import { useTranslations } from "next-intl";

function Hero() {
    const t = useTranslations();

    return (
        <div className="containers relative bg-linear-to-b from-white/40 to-white/40 rounded-[50px] pt-13.75 pl-17.25 pb-25 pr-17 ">
            <Header />
            <div className="flex items-center justify-between ">
                <div>
                    <h1 className="text-[64px] leading-[150%] text-[#000000] w-75 font-normal mb-4.25">
                        {t('hero.title')}
                    </h1>

                    <ButtonWithIcon
                        icon="/arrow.svg"
                        text={t('hero.viewMenu')}
                        iconPosition="right"
                        className="rounded-[13px] px-[16px] py-[15px] text-[18px] transition-all duration-200 hover:opacity-80 active:scale-95"
                        iconHeight={18}
                        iconWidth={18}
                    />
                </div>

                <Image
                    style={{ width: "auto", height: "auto" }}
                    src={'/food.svg'}
                    alt="food"
                    width={613}
                    height={609}
                />
            </div>

            <Image
                width={1300}
                height={300}
                src='/leaf.png'
                className="hero-background"
                alt="leaf"
            />
        </div>
    )
}

export default Hero;