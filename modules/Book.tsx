import Image from "next/image";
import ButtonWithIcon from '../components/Button'
import Input from '../components/Input'
import Select from '../components/Select'

function Book() {
    return (
        <div className='pt-37.5 containers relative'>
            <div className="bg-[#FFFFFF66] rounded-[31px] pt-36.5 pb-16.25 px-13.5 max-w-115.75 relative">
                <div className="absolute -top-7.5 p-2 rounded-full bg-[#FFFFFF66]">
                    <span className="bg-black p-7 inline-flex items-center justify-center rounded-full">
                        <Image width={55} height={55} src="/dish.svg" alt="dish" />
                    </span>
                </div>
                <h3 className='text-[32px] mb-8.5'>Забронировать стол</h3>
                <form>
                    <Input placeholder='Ваш номер' type='text' extraClass='mb-[41px]' />
                    <Select
                        placeholder="На сколько человек?"
                        options={[
                            { value: "1", label: "1 человек" },
                            { value: "2", label: "2 человека" },
                            { value: "3", label: "3 человека" },
                            { value: "4", label: "4 человека" },
                            { value: "5", label: "5 человек" },
                            { value: "6", label: "6 человек" },
                            { value: "7", label: "7 человек" },
                            { value: "8", label: "8+ человек" },
                        ]}
                        extraClass="mb-[41px]"
                    />
                    <Input type='date' placeholder='Выберите дату' extraClass='mb-[41px]' />
                    <Input type='time' extraClass='mb-[41px]' />
                    <Select placeholder="Выберите место"
                        options={[
                            { value: "1", label: "Ресторан «Азия»" },
                            { value: "2", label: "Кафе «Самарканд»" },
                            { value: "3", label: "Банкетный зал «Ташкент»" },
                            { value: "4", label: "Отель «Hilton»" },
                            { value: "5", label: "Клуб «Infinity»" },
                            { value: "6", label: "Терраса на крыше" },
                        ]}
                        extraClass="mb-[8px]"
                    />
                    <p className='text-[#06004C] text-[13px] cursor-pointer mb-10.25'>Выбрать места на карте </p>
                    <ButtonWithIcon className='w-42.25 h-14.75 flex items-center justify-center text-[18px] rounded-[13px]' text='Забронировать' />
                </form>
            </div>
            <Image className='absolute top-12.5 -right-27.5' src="/pizza.svg" alt="" width={805} height={800} />
            <Image src="/pizzaleaf.svg" className='absolute -top-12.5 right-100' alt="pizza leaf" width={300} height={300} />
            <Image src="/pizzaleaf2.svg" className='absolute -bottom-32.5 right-50' alt="pizza leaf" width={300} height={300} />
        </div>
    )
}

export default Book