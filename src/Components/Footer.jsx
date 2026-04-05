import { FaArrowUp } from "react-icons/fa"

const Footer = () => {

  return (
    <footer className="w-full border-t border-border mt-10">
      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <p>© 2026 Zorvyn FinTech Pvt. Ltd. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <button className="hover:text-primary transition">Terms</button>
          <button className="hover:text-primary transition">Privacy</button>
          <button className="p-2 rounded-full bg-muted hover:bg-primary hover:text-white transition"><FaArrowUp className="text-xs" /></button>
        </div>
      </div>
    </footer>
  )
}

export default Footer