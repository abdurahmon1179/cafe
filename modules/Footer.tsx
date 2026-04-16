import Image from "next/image";
import FooterColumn from '../components/FooterMenu';
import { getTranslations } from 'next-intl/server';

async function Footer() {
  const t = await getTranslations('footer');

  return (
    <div className='footer pt-19 pb-17.75'>
      <div className='containers flex justify-between'>
        <div>
          <Image src="/footerlogo.svg" alt="" width={136} height={70} />
          <span className='flex items-center gap-2.5 py-2.5'>
            <Image src="/tg.svg" alt="" width={19} height={19} />
            <Image src="/whatsup.svg" alt="" width={19} height={19} />
            <Image src="/fc.svg" alt="" width={19} height={19} />
            <Image src="/instagram.svg" alt="" width={19} height={19} />
          </span>
        </div>

        <FooterColumn
          title={t('services.title')}
          items={[
            t('services.prices'),
            t('services.tracking'),
            t('services.reportError'),
            t('services.terms'),
          ]}
        />

        <FooterColumn
          title={t('company.title')}
          items={[
            t('company.reports'),
            t('company.contact'),
            t('company.management'),
          ]}
        />

        <FooterColumn
          title={t('address.title')}
          items={[
            t('address.full'),
            t('address.phone'),
            t('address.email'),
          ]}
        />
      </div>
    </div>
  )
}

export default Footer;