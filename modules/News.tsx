import { GetAll } from "@/service";
import ButtonWithIcon from "../components/Button";
import ReviewCard from "../components/User";
import { NewsType } from "@/@types";
import { IMG_API } from "@/hook/GetEnv";
import { Link } from "@/i18n/navigation"
import { getTranslations } from 'next-intl/server';

async function News() {
    const t = await getTranslations('newsgallery');

    const NewsData: { data: NewsType[] } = await GetAll("/news");

    return (
        <div className="containers pt-17.75 pb-17.75">
            <h2 className="text-center text-[48px]">
                {t('title')}
            </h2>

            <div className="flex items-center justify-between mt-32 mb-17.75">
                {NewsData.data.slice(0, 3).map((item) => (
                    <ReviewCard
                        key={item.id}
                        avatar={`${IMG_API}/${item.author.avatar}`}
                        image={`${IMG_API}/${item.image}`}
                        name={`${item.author.firstName} ${item.author.lastName ?? ""}`}
                        text={item.description}
                    />
                ))}
            </div>

            <div className='flex justify-end'>
                <Link href="/news">
                    <ButtonWithIcon
                        icon="/arrow.svg"
                        text={t('viewAll')}
                        iconPosition="right"
                        className="rounded-tl-[13px] rounded-tr-[13px] rounded-bl-[13px] rounded-br-none px-4 py-3.75 text-[18px]"
                        iconHeight={18}
                        iconWidth={18}
                    />
                </Link>
            </div>
        </div>
    )
}

export default News;