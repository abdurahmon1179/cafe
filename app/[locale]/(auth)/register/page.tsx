"use client"

import ButtonWithIcon from "@/components/Button";
import Input from "@/components/Input";
import { useRouter } from "@/i18n/navigation";
import { LogIn } from "@/service";
import { Funnel_Sans } from "next/font/google";
import Link from "next/link";
import { SubmitEvent } from "react";

function page() {
    const router = useRouter()
    async function handleSubmit(e:SubmitEvent<HTMLFormElement>){
        e.preventDefault()
        const userInfo = {
            firstName: e.target.firstName.value,
            lastName: e.target.lastName.value,
            email: e.target.email.value,
            username: e.target.username.value,
            password: e.target.password.value
        }
        await LogIn(userInfo).then(res => {
            router.push("/login")
        })
    }
    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="bg-[#FFFFFF66] rounded-[31px] pt-15.75 pb-16.25 px-13.5 max-w-115.75 relative">


                <h3 className="text-[32px] font-bold mb-8.5 text-center">
                    Зарегистрироваться
                </h3>

                <form onSubmit={handleSubmit}>
                    <Input name="email" placeholder="Ваш email" type="email" extraClass="mb-[40px]" />

                    <Input name="firstName" placeholder="first name" type="text" extraClass="mb-[40px]" />

                    <Input name="lastName" placeholder="last name" type="text" extraClass="mb-[40px]" />

                    <Input name="password" placeholder="Пароль" type="password" extraClass="mb-[40px]" />

                    <Input name="username"  placeholder="username" type="text" extraClass="mb-2" />

                    <div className="flex items-start gap-2 mb-6">
                        <input type="checkbox" className="mt-1" />
                        <p className="text-[13px] text-[#06004C] leading-[1.4]">
                            Я прочитал и принял Политику конфиденциальности и Условия*
                        </p>
                    </div>

                    <ButtonWithIcon
                        className="w-full h-14.75 flex items-center justify-center text-[18px] rounded-[13px] mb-4"
                        text="Зарегистрироваться"
                    />

                    <Link
                        href="/login"
                        className="text-[13px] flex items-center justify-center text-[#06004C] cursor-pointer"
                    >
                        Уже есть аккаунт?
                    </Link>
                </form>
            </div>
        </div>
    );
}

export default page;