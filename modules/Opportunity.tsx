import FeatureCard from "../components/FeatureCard";
import { getTranslations } from 'next-intl/server';

async function Opportunity() {
    const t = await getTranslations('opportunity');

    return (
        <div className="containers pt-16.75 mb-17.75">
            <h2 className="text-[48px] text-center mb-19.25">
                {t('title')}
            </h2>

            <div className="flex justify-between flex-wrap gap-y-22.75">
                <FeatureCard
                    icon="/hotfood.svg"
                    title={t('features.quality.title')}
                    description={t('features.quality.description')}
                />
                <FeatureCard
                    icon="/car.svg"
                    title={t('features.delivery.title')}
                    description={t('features.delivery.description')}
                />
                <FeatureCard
                    icon="/small.svg"
                    title={t('features.recipes.title')}
                    description={t('features.recipes.description')}
                />
                <FeatureCard
                    icon="/place.svg"
                    title={t('features.atmosphere.title')}
                    description={t('features.atmosphere.description')}
                />
                <FeatureCard
                    icon="/chef.svg"
                    title={t('features.chefs.title')}
                    description={t('features.chefs.description')}
                />
                <FeatureCard
                    icon="/service.svg"
                    title={t('features.service.title')}
                    description={t('features.service.description')}
                />
            </div>
        </div>
    )
}

export default Opportunity;