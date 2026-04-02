import Image from "next/image";

function Header() {
    return (
        <div className="flex items-center justify-between pb-20">
            <Image src="/logo.svg" alt="logo" width={100} height={40} />

            <ul className="flex items-center gap-10.5">
                <li className="text-[18px] cursor-pointer">Меню</li>
                <li className="text-[18px] cursor-pointer">Новости</li>
                <li className="text-[18px] cursor-pointer">Бронирование</li>
                <li className="text-[18px] cursor-pointer">О нас</li>
                <li className="text-[18px] cursor-pointer">Контакты</li>
            </ul>

            <div className="flex items-center gap-6.5">
                <Image src="/like.svg" alt="like" width={24} height={24} className="cursor-pointer" />
                <Image src="/save.svg" alt="save" width={24} height={24} className="cursor-pointer" />
            </div>
        </div>
    );
}

export default Header;