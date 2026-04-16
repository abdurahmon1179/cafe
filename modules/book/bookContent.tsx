"use client"

import Image from "next/image";
import { Reservation } from "@/service";
import { SubmitEvent } from "react";
import Input from "@/components/Input";
import Select from "@/components/Select";
import ButtonWithIcon from "@/components/Button";
import { useTranslations } from "next-intl";

function BookContent({ options}:any) {
      const t = useTranslations("bookingForm");
    async function handleBook(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        const dataTable = {
            email: e.target.email.value,
            guestCount: e.target.countPeople.value-0,
            reservationDate: e.target.date.value,
            reservationTime: e.target.time.value,
            tableId: e.target.tableId.value -0
        }
        // console.log(dataTable);
        
        await Reservation(dataTable).then(res => {
            console.log(res);
        })
    }
    return (


        <div className='pt-37.5 containers relative'>
            <div className="bg-[#FFFFFF66] rounded-[31px] pt-36.5 pb-16.25 px-13.5 max-w-115.75 relative">
                <div className="absolute -top-7.5 p-2 rounded-full bg-[#FFFFFF66]">
                    <span className="bg-black p-7 inline-flex items-center justify-center rounded-full">
                        <Image width={55} height={55} src="/dish.svg" alt="dish" />
                    </span>
                </div>

                <h3 className='text-[32px] mb-8.5'>{t('title')}</h3>

                <form onSubmit={handleBook}>
                    <Input
                        name="email"
                        placeholder={t('email')}
                        type='email'
                        extraClass='mb-[41px]'
                    />

                    <Select
                        name="countPeople"
                        placeholder={t('people')}
                        options={[
                            { value: "1", label: t('peopleCount', { count: 1 }) },
                            { value: "2", label: t('peopleCount', { count: 2 }) },
                            { value: "3", label: t('peopleCount', { count: 3 }) },
                            { value: "4", label: t('peopleCount', { count: 4 }) },
                            { value: "5", label: t('peopleCount', { count: 5 }) },
                            { value: "6", label: t('peopleCount', { count: 6 }) },
                            { value: "7", label: t('peopleCount', { count: 7 }) },
                            { value: "8", label: t('peopleCount8') },
                        ]}
                        extraClass="mb-[41px]"
                    />

                    <Input
                        name="date"
                        type='date'
                        // placeholder={t('date')}
                        extraClass='mb-[41px]'
                    />

                    <Input
                        name="time"
                        type='time'
                        // placeholder={t('time')}
                        extraClass='mb-[41px]'
                    />

                    <Select
                        name="tableId"
                        // placeholder={t('selectTable')}
                        options={options}
                        extraClass="mb-[8px]"
                    />

                    <p className='text-[#06004C] text-[13px] cursor-pointer mb-10.25'>
                        {t('selectOnMap')}
                    </p>

                    <ButtonWithIcon
                        className='w-42.25 h-14.75 flex items-center justify-center text-[18px] rounded-[13px]'
                        text={t('button')}
                    />
                </form>
            </div>

            <Image className='absolute top-12.5 -right-27.5' src="/pizza.svg" alt="" width={805} height={800} />
            <Image src="/pizzaleaf.svg" className='absolute -top-12.5 right-100' alt="pizza leaf" width={300} height={300} />
            <Image src="/pizzaleaf2.svg" className='absolute -bottom-32.5 right-50' alt="pizza leaf" width={300} height={300} />
        </div>
    )
}

export default BookContent;