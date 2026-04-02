import FoodCard from '../components/FoodCard'
import ButtonWithIcon from '../components/Button'
import { GetAll } from '@/service'
import { ProductType } from '@/@types'
import { API, IMG_API } from '@/hook/GetEnv'
import Image from 'next/image'

async function Popular() {
    const products: { data: ProductType[] } = await GetAll("/products")
    console.log(products);

    return (
        <div className='relative'>
            <div className='containers pt-15 '>
                <h1 className='text-[#000000] text-[48px] text-center mb-28'>Популярные блюда</h1>
                <div className='flex items-center justify-between pb-21.25'>
                    {
                        products.data.map(item => (
                            <FoodCard
                                title={item.name}
                                description={item.description}
                                price={item.price}
                                key={item.id}
                                image={`${IMG_API}/${item.image}`}
                                extraClass='transition-transform duration-300 hover:scale-[1.1]'
                            />
                        ))
                    }

                </div>
                <Image width={170} height={170} src="/leafpop.svg" className='absolute top-0 right-0' alt="leaf" />
                <Image width={170} height={170} src="/leaf3.svg" className='absolute bottom-0 left-0' alt="" />
                <div className='flex justify-end'>
                    <ButtonWithIcon icon="/arrow.svg" text="Посмотреть меню" iconPosition="right" className="rounded-tl-[13px] rounded-tr-[13px] rounded-bl-[13px] rounded-br-none px-4 py-3.75 text-[18px]" iconHeight={18} iconWidth={18} />
                </div>
            </div>
        </div>
    )
}

export default Popular
