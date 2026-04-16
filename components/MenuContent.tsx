"use client";

import { useEffect, useState } from "react";
import { ProductType, CategoryType } from "@/@types";
import FoodCard from "./FoodCard";
import { IMG_API } from "@/hook/GetEnv";

function MenuContent({
    categories,
    products,
}: {
    categories: CategoryType[];
    products: ProductType[];
}) {
    const [categoryId, setCategoryId] = useState<number | null>(null);
    const [filtered, setFiltered] = useState<ProductType[]>([]);

    useEffect(() => {
        if (categories.length > 0) {
            setCategoryId(categories[0].id);
        }
    }, [categories]);
    useEffect(() => {
        if (categoryId !== null) {
            const result = products.filter(
                (p) => p.category.id === categoryId
            );
            setFiltered(result);
        }
    }, [categoryId, products]);

    return (
        <>
            <div className="mb-17.75 flex items-center mx-auto gap-6 bg-linear-to-b from-white/40 to-white/40 rounded-[27px] py-2.5 px-5 w-fit">
                {categories.map((item) => (
                    <li
                        key={item.id}
                        onClick={() => setCategoryId(item.id)}
                        className={`list-none text-[20px] font-bold cursor-pointer px-4 py-1 rounded-[20px] ${categoryId === item.id ? "bg-white/40" : ""
                            }`}
                    >
                        {item.name}
                    </li>
                ))}
            </div>

            <div className="flex items-center justify-between">
                {filtered.length > 0 ? (
                    filtered.map((item) => (
                        <FoodCard description={item.description} image={`${IMG_API}/${item.image}`} price={item.price} title={item.name} />
                    ))
                ) : (
                    <p className="col-span-3 text-center text-gray-500">
                        Not found
                    </p>
                )}
            </div>
        </>
    );
}

export default MenuContent;