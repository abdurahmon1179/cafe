import FoodCard from '../components/FoodCard';
import ButtonWithIcon from '../components/Button';
import { GetAll } from '@/service';
import { ProductType } from '@/@types';
import { API, IMG_API } from '@/hook/GetEnv';
import Image from 'next/image';
import { Link } from "@/i18n/navigation"


import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";

import { getTranslations } from 'next-intl/server';

async function Popular() {
    const t = await getTranslations();

    const products: { data: ProductType[] } = await GetAll("/products");

    return (
        <div className='relative'>
            <div className='containers pt-15 '>
                <h1 className='text-[#000000] text-[48px] text-center mb-28'>
                    {t('popular.title')}
                </h1>

                <Carousel
                    opts={{ align: "start" }}
                    className="w-full pb-21.25"
                >
                    <CarouselContent className='pt-17.5 h-125'>
                        {products.data.map((item) => (
                            <CarouselItem
                                key={item.id}
                                className="basis-full sm:basis-1/2 lg:basis-1/3"
                            >
                                <div className="flex justify-center">
                                    <Link href={`/product/${item.id}`}>
                                        <FoodCard
                                            title={item.name}
                                            description={item.description}
                                            price={item.price}
                                            image={`${IMG_API}${item.image}`}
                                            extraClass='transition-transform duration-300 hover:scale-[1.1] cursor-pointer'
                                        />
                                    </Link>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious />
                    <CarouselNext />
                </Carousel>

                <Image width={170} height={170} src="/leafpop.svg" className='absolute top-0 right-0' alt="leaf" />
                <Image width={170} height={170} src="/leaf3.svg" className='absolute bottom-0 left-0' alt="" />

                <div className='flex justify-end'>
                    <Link href="/menu">
                        <ButtonWithIcon
                            icon="/arrow.svg"
                            text={t('hero.viewMenu')}
                            iconPosition="right"
                            className="rounded-tl-[13px] rounded-tr-[13px] rounded-bl-[13px] rounded-br-none px-4 py-3.75 text-[18px]"
                            iconHeight={18}
                            iconWidth={18}
                        />
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Popular;