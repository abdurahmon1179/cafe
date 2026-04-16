"use client"

import ButtonWithIcon from "@/components/Button";
import Input from "@/components/Input";
import { useRouter } from "@/i18n/navigation";
import { SignIn } from "@/service";
import { setCookie } from "cookies-next";
import Image from "next/image";
import Link from "next/link";
import { SubmitEvent } from "react";

function page() {
  const router = useRouter()

  async function handleLogIn(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = {
      username: e.target.username.value,
      password: e.target.password.value
    }
    await SignIn(data).then(res => {
      setCookie("token", res.data.accessToken)
      setCookie("user", `${res.data.user.firstName} ${res.data.user.lastName}`)
      setCookie("userId", `${res.data.user.id}`)
      setCookie("userRole", `${res.data.user.role}`)
      if(res.data.user.role == "ADMIN"){
        router.push("/admin")
      }
      else{
        router.push("/")
      }
    })
  }
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-[#FFFFFF66] rounded-[31px] pt-36.5 pb-16.25 px-13.5 max-w-115.75 relative">

        <div className="absolute -top-7.5 p-2 rounded-full bg-[#FFFFFF66]">
          <span className="bg-black p-7 inline-flex items-center justify-center rounded-full">
            <Image width={55} height={55} src="/dish.svg" alt="dish" />
          </span>
        </div>

        <h3 className="text-[32px] mb-8.5">
          Вход в аккаунт
        </h3>

        <form onSubmit={handleLogIn}>
          <Input
            name="username"
            placeholder="username"
            type="text"
            extraClass="mb-[25px]"
          />

          <Input
            name="password"
            placeholder="password"
            type="password"
            extraClass="mb-2"
          />

          <p className="text-[13px] text-left text-[#06004C] cursor-pointer mb-[25px]">
            Забыли пароль?
          </p>

          <ButtonWithIcon
            className="w-full h-14.75 flex items-center justify-center text-[18px] rounded-[13px] mb-4"
            text="Войти"
          />

          <Link href={"/register"} className="text-[13px] flex items-center justify-center text-[#06004C] cursor-pointer">
            Еще нет учетной записи?
          </Link>
        </form>
      </div>
    </div>
  );
}

export default page;