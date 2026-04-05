import {useState, useLayoutEffect } from "react"
import {NavLink} from "react-router-dom"
import {CgProfile} from "react-icons/cg"
import { HiMenu} from "react-icons/hi"
import {MdDarkMode, MdLightMode} from "react-icons/md"

const getInitialTheme = () => {
    if (typeof window === "undefined") return false
    const saved = localStorage.getItem("theme")
    if (saved === "dark") return true
    if (saved === "light") return false
    return false
}

const Header = ({ onMenuOpen, role, setRole }) => {
    const [dark, setDark] = useState(getInitialTheme)
    useLayoutEffect(() => {
        if (dark) {
            document.documentElement.classList.add("dark")
        } else {
            document.documentElement.classList.remove("dark")
        }
    }, [dark])

    const toggleTheme = () => {
        setDark(prev => {
            const newTheme = !prev
            if (newTheme) {
                document.documentElement.classList.add("dark")
                localStorage.setItem("theme", "dark")
            } else {
                document.documentElement.classList.remove("dark")
                localStorage.setItem("theme", "light")
            }
            return newTheme
        })
    }

    const linkClass = ({ isActive }) => `nav-link transition ${isActive ? "text-primary font-semibold" : "hover:text-primary"}`

    return (
        <header className="w-full border-b border-border screen-glass sticky top-0 z-50 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2 group">
                    <img src={dark ? "/zorvynDarkLogo.png" : "/zorvynLightLogo.jpg"} className="h-10 transition-transform duration-300 group-hover:scale-105" alt="logo"/>
                </div>
                <ul className="hidden md:flex items-center gap-8 font-medium text-foreground">
                    <NavLink to="/" className={linkClass}>Dashboard</NavLink>
                    {role === "admin" && (
                        <>
                            <NavLink to="/transactions" className={linkClass}>Transactions</NavLink>
                            <NavLink to="/insights" className={linkClass}>Insights</NavLink>
                        </>
                    )}
                    <select value={role} onChange={(e) => setRole(e.target.value)} className="bg-card border border-border px-2 py-1 rounded text-sm">
                        <option value="viewer">Viewer</option>
                        <option value="admin">Admin</option>
                    </select>
                    <li onClick={() => window.location.href = "/profile"} className="flex items-center gap-2 px-3 py-1 rounded-full hover:bg-muted hover:text-primary transition cursor-pointer">
                        <CgProfile className="text-xl" />
                    </li>
                    <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-muted hover:scale-110 transition">
                        {dark ? <MdLightMode /> : <MdDarkMode />}
                    </button>
                </ul>
                <div className="md:hidden flex items-center gap-3">
                    <select value={role} onChange={(e) => setRole(e.target.value)} className="bg-card border border-border px-2 py-1 rounded text-sm">
                        <option value="viewer">Viewer</option>
                        <option value="admin">Admin</option>
                    </select>
                    <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-muted transition">
                        {dark ? <MdLightMode /> : <MdDarkMode />}
                    </button>
                    <button onClick={onMenuOpen}>
                        <HiMenu className="text-2xl cursor-pointer" />
                    </button>
                </div>
            </div>
        </header>
    )
}

export default Header
