import ButtonWithIcon from "../components/Button"
import ReviewCard from "../components/User"

function News() {
    return (
        <div className="containers pt-17.75 pb-17.75">
            <h2 className="text-center text-[48px]">Новости/Галерея</h2>
            <div className="flex items-center justify-between mt-32 mb-17.75">
                <ReviewCard avatar="/sergey.svg" image="cafe.svg" name="Сергей" text="Используйте гибкие структуры, чтобы предоставить надежный обзор для обзоров высокого уровня. Итеративные подходы к данным корпоративной." />
                <ReviewCard avatar="/sergey.svg" image="cafe2.svg" name="Сергей" text="Используйте гибкие структуры, чтобы предоставить надежный обзор для обзоров высокого уровня. Итеративные подходы к данным корпоративной." />
                <ReviewCard avatar="/sergey.svg" image="cafe3.svg" name="Сергей" text="Используйте гибкие структуры, чтобы предоставить надежный обзор для обзоров высокого уровня. Итеративные подходы к данным корпоративной." />
            </div>
            <div className='flex justify-end'>
                <ButtonWithIcon icon="/arrow.svg" text="Посмотреть меню" iconPosition="right" className="rounded-tl-[13px] rounded-tr-[13px] rounded-bl-[13px] rounded-br-none px-4 py-3.75 text-[18px]" iconHeight={18} iconWidth={18} />
            </div>
        </div>
    )
}

export default News
