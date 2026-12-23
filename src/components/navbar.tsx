import { ThemeSwitcher } from "./theme/theme-switcher"

const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent">
            <ThemeSwitcher/>
        </nav>
    )
}

export default Navbar