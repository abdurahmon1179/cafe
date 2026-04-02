import Image from "next/image";
import FooterColumn from '../components/FooterMenu'

function Footer() {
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
          title="Наши услуги"
          items={[
            "Цены",
            "Отслеживание",
            "Cообщить об ошибке",
            "Условия услуг"
          ]}
        />
        <FooterColumn
          title="Наша компания"
          items={[
            "Отчетность",
            "Cвяжитесь с нами",
            "Управление"
          ]}
        />
        <FooterColumn
          title="Адрес"
          items={[
            "Узбекистан, Ташкент Улица, 24",
            "+99894848844848",
            "info@bmgsoft.com"
          ]}
        />
      </div>
    </div>
  )
}

export default Footer