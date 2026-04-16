import ButtonWithIcon from "@/components/Button"
import HeaderHero from "@/components/Header"
import { Footer, Header, Popular } from "@/modules"
import Image from "next/image"
import Link from "next/link"

function page() {
    return (
        <div>
            <Header />
            <div className="containers relative bg-linear-to-b from-white/40 to-white/40 rounded-[50px] pt-13.75 pl-17.25 pb-25 pr-17">
                <HeaderHero />

                <span className="flex items-center gap-1 mb-7.5">
                    <Link href={'/'} className="text-[18px] text-[#626464] cursor-pointer hover:text-[#000000]">Главная</Link>
                    <Image src={'/public2.svg'} width={15} height={15} alt="arrow" />
                    <Link href={'/menu'} className="text-[18px] text-[#626464] cursor-pointer hover:text-[#000000]">Меню</Link>
                    <Image src={'/public2.svg'} width={15} height={15} alt="arrow" />
                    <p className="text-[18px]">Capuccino</p>
                </span>

                <h2 className="text-[48px] font-bold text-center mb-15">Бургер</h2>

                <div className="flex">
                    <img src="" alt="img" width={719} height={719} />

                    <div>
                        <h3 className="text-[40px] font-semibold mb-5.25">Дабл бургер</h3>
                        <span className="flex gap-12 mb-10.75">
                            <p className="text-[32px] font-semibold">4.00$</p>
                            <span className="flex items-center gap-3.5">
                                <Image src={'/rating.svg'} alt="rating" width={145} height={29} />
                                <p>4,0</p>
                                <p>(Смотреть отзывы)</p>
                            </span>
                        </span>
                        <h3 className="text-[32px] font-semibold mb-6.5">Описание:</h3>
                        <p className="text-[24px] w-132.5 mb-12.5">Эти двусторонние шелковые брюки с запахом икат сочетают в себе универсальность двух потрясающих рисунков ткани. Эти брюки, изготовленные из очаровательной ткани икат, позволяют вам выбрать предпочтительный узор, что делает их универсальным дополнением к вашему гардеробу.</p>
                        <div>
                            <ButtonWithIcon text="В корзину" className="px-10.25 py-4 font-semibold"/>
                        </div>
                    </div>
                </div>
            </div>
            <Popular/>
            <br />
            <br />
            <br />
            <Footer/>
        </div>
    )
}

export default page
