import { CategoryType, ProductType } from "@/@types";
import HeaderMenu from "@/components/Header";
import MenuContent from "@/components/MenuContent";
import { Footer, Header, News } from "@/modules";
import { GetAll } from "@/service";
import Image from "next/image";
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';   

async function MenuPage() {
    const t = await getTranslations('menupage');

    const { data: categories }: { data: CategoryType[] } = await GetAll("/categories");
    const { data: products }: { data: ProductType[] } = await GetAll("/products");

    return (
        <div>
            <Header />

            <div className="containers relative bg-linear-to-b from-white/40 to-white/40 rounded-[50px] pt-13.75 pl-17.25 pb-25 pr-17">
                <HeaderMenu />

                <span className="flex items-center gap-1 mb-7.5">
                    <Link href="/" className="text-[18px] text-[#626464] cursor-pointer hover:text-[#000000]">
                        {t('breadcrumb.home')}
                    </Link>
                    <Image src="/public2.svg" width={15} height={15} alt="arrow" />
                    <p className="text-[18px]">{t('breadcrumb.menu')}</p>
                </span>

                <h2 className="text-center font-bold text-[48px] mb-14.5">
                    {t('title')}
                </h2>

                <MenuContent
                    categories={categories}
                    products={products}
                />
            </div>

            <News />
            <Footer />
        </div>
    )
}

export default MenuPage;