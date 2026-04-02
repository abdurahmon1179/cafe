import { API } from "@/hook/GetEnv"

export const GetAll = async (URL:string) =>{
    const result = await fetch(`${API}${URL}`,{
        next:{revalidate:60}
    })
    const data = await result.json()
    return data
}