import HeaderContact from "../components/HeaderContact"
import LanguageSelect from "../components/LanguageSelect"
import ButtonWithIcon from "../components/Button"

function Header() {
    return (
        <div className="containers pt-3.25 flex items-center justify-between pb-11">
            <div className="flex items-center gap-6.75">
                <HeaderContact icon="/call.svg" text="+998(90)758383833" />
                <HeaderContact icon="/email.svg" text="info@bmgsoft.com" width={19} height={16} />
            </div>
            <div className="flex gap-8.75">
                <LanguageSelect />
                <ButtonWithIcon text="Вход в аккаунт" icon="/login.svg" iconPosition="left"/>
            </div>
        </div>
    )
}

export default Header
