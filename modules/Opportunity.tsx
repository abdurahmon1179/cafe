import FeatureCard from "../components/FeatureCard"

function Opportunity() {
    return (
        <div className="containers pt-16.75 mb-17.75">
            <h2 className="text-[48px] text-center mb-19.25">Почему именно мы?</h2>
            <div className="flex justify-between flex-wrap gap-y-22.75">
                <FeatureCard icon="/hotfood.svg" title="Качественные продукты" description="Входные билеты в музеи, для посещения достопримечательностей, памятников"/>
                <FeatureCard icon="/car.svg" title="Быстрая доставка" description="Входные билеты в музеи, для посещения достопримечательностей, памятников"/>
                <FeatureCard icon="/small.svg" title="Вкусные рецепты" description="Входные билеты в музеи, для посещения достопримечательностей, памятников"/>
                <FeatureCard icon="/place.svg" title="Уютная атмосфера" description="Входные билеты в музеи, для посещения достопримечательностей, памятников"/>
                <FeatureCard icon="/chef.svg" title="Опытные повара" description="Входные билеты в музеи, для посещения достопримечательностей, памятников"/>
                <FeatureCard icon="/service.svg" title="Обслуживания" description="Входные билеты в музеи, для посещения достопримечательностей, памятников"/>
            </div>
        </div>
    )
}

export default Opportunity
