import { useEffect } from "react"
import { NavLink } from "react-router-dom"
import { CgProfile } from "react-icons/cg"
import { HiX } from "react-icons/hi"

const MobileSidebar = ({ isOpen, onClose, role }) => {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden"
        } else {
            document.body.style.overflow = ""
        }
        return () => { document.body.style.overflow = "" }
    }, [isOpen])

    return (
        <>
            <div onClick={onClose} className={`fixed inset-0 z-[9998] bg-black/55 transition-opacity duration-200 ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`} />
            <div className={`fixed top-0 right-0 h-full w-[260px] z-[9999] bg-[var(--sidebar-bg)] border-l border-border shadow-[-8px_0_40px_rgba(0,0,0,0.3)] flex flex-col transform transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
                <div className="flex justify-between items-center px-5 py-[18px] border-b border-border shrink-0">
                    <span className="font-bold text-base">Navigation</span>
                    <HiX onClick={onClose} className="text-[1.4rem] cursor-pointer" />
                </div>
                <nav className="flex flex-col flex-1 ">
                    {[
                        { to: "/", label: "Dashboard" },
                        ...(role === "admin" ? [{ to: "/transactions", label: "Transactions" }, { to: "/insights", label: "Insights" }] : [])
                    ].map(({ to, label }) => (
                        <NavLink key={to} to={to} onClick={onClose}>
                            {({ isActive }) => (
                                <div
                                    className={`relative block px-6 py-[15px] transition group ${isActive ? "text-primary font-semibold bg-muted" : "text-foreground hover:bg-muted"}`}>
                                    <span className="relative z-10">{label}</span>
                                    <span className={`absolute left-6 bottom-2 h-[2px] bg-primary transition-all duration-300 ${isActive ? "w-[60%]" : "w-0 group-hover:w-[60%]"}`} />
                                </div>
                            )}
                        </NavLink>
                    ))}
                </nav>

                <NavLink to="/profile" onClick={onClose} className="px-6 py-4 border-t border-border flex items-center gap-2.5 cursor-pointer shrink-0 hover:bg-muted transition">
                    <CgProfile className="text-[1.2rem]" />
                    <span>User Profile</span>
                </NavLink>
            </div>
        </>
    )
}

export default MobileSidebar