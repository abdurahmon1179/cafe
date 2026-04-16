import { GetAll } from "@/service"
import CategoryContent from "./_categoryContent"


export type CategoryType = {
    id: number | string
    name: string
    image?: string
    description?: string
    menuCount?: number
}

export default async function CategoryPage() {
    const { data: categories }: { data: CategoryType[] } = await GetAll("/categories")
    console.log(categories);
    
    return <CategoryContent categories={categories} />
}