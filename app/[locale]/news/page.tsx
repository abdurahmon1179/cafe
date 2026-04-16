import { GalleryType, NewsType } from "@/@types"
import HeaderMenu from "@/components/Header"
import ReviewCard from "@/components/User"
import { IMG_API } from "@/hook/GetEnv"
import { Footer, Header, News } from "@/modules"
import { GetAll } from "@/service"
import Image from "next/image"
import Link from "next/link" 

async function page() {
    const NewsData: { data: NewsType[] } = await GetAll("/news")
    const Gallery: { data: GalleryType[] } = await GetAll('/galleries')
    console.log(Gallery);

    return (
        <div>
            <Header />

            <div className="containers relative bg-linear-to-b from-white/40 to-white/40 rounded-[50px] pt-13.75 pl-17.25 pr-17 ">
                <HeaderMenu />

                <span className="flex items-center gap-1 mb-7.5">
                    <Link href={'/'} className="text-[18px] text-[#626464] cursor-pointer hover:text-[#000000]">Главная</Link>
                    <Image src={'/public2.svg'} width={15} height={15} alt="arrow" />
                    <p className="text-[18px]">Новости</p>
                </span>

                <h2 className="text-center font-bold text-[48px] mb-32">Новости</h2>
                <div className="flex items-center justify-between flex-wrap gap-y-49.25">
                    {NewsData.data.map((item) => (
                        <ReviewCard
                            key={item.id}
                            avatar={`${IMG_API}/${item.author.avatar}`}
                            image={`${IMG_API}/${item.image}`}
                            name={`${item.author.firstName} ${item.author.lastName ?? ""}`}
                            text={item.description}
                        />
                    ))}
                </div>


                <h2 className="text-center font-bold text-[48px] mb-18.75 mt-15">Галерея</h2>
                <div className="flex pb-12.5 items-center justify-between flex-wrap gap-y-11.75 gap-x-6.75">
                    {Gallery.data.map((item:GalleryType) => (
                        <Image
                            key={item.id}
                            src={`${IMG_API}/${item.image}`}
                            alt="gallery"
                            width={274}
                            height={185}
                        />
                    ))}
                </div>
            </div>

            <div className="mt-17.5">
                <Footer/>
            </div>
        </div>
    )
}

export default page
