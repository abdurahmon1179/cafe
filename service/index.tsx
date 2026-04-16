"use server"

import { API } from "@/hook/GetEnv"
import { revalidatePath } from "next/cache"

export const GetAll = async (URL: string) => {
    const result = await fetch(`${API}${URL}`, {
        next: { revalidate: 60 }
    })
    const data = await result.json()
    return data
}

export const Create = async (URL: string, body: any) => {
    const result = await fetch(`${API}${URL}`, {
        method:"POST",
        headers:{
            "Content-type":"application/json"
        },
        body:JSON.stringify(body)
    })
    revalidatePath("/admin/category")
    const data = await result.json()
    return data
}

export const LogIn = async (data: any) => {
    const result = await fetch(`${API}/auth/signup`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    const response = await result.json()
    return response
}



export const SignIn = async (data: any) => {
    const result = await fetch(`${API}/auth/signin`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    const response = await result.json()
    return response
}


export const Reservation = async (data: any) => {
    const result = await fetch(`${API}/reservations/create`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    const response = await result.json()
    return response
}
