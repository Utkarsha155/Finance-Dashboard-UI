import { useState } from "react"
import { Routes, Route, Navigate } from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import Transactions from "./pages/Transactions"
import Header from "./Components/Header"
import Insights from "./pages/Insights"
import MobileSidebar from "./Components/MobileSidebar"
import Profile from "./pages/Profile"
import Footer from "./Components/Footer"

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [role, setRole] = useState(() => {
    return localStorage.getItem("role") || "viewer"
  })

  const handleRoleChange = (newRole) => {
    setRole(newRole)
    localStorage.setItem("role", newRole)
  }

  return (
    <>
      <div className="min-h-screen flex flex-col">
        <Header onMenuOpen={() => setSidebarOpen(true)} role={role} setRole={handleRoleChange}/>
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/transactions" element={role === "admin" ? <Transactions role={role} /> : <Navigate to="/" />}/>
            <Route path="/insights" element={role === "admin" ? <Insights /> : <Navigate to="/" />}/>
            <Route path="/profile" element={<Profile role={role} />} />
          </Routes>
        </main>
        <Footer/>
      </div>
      <MobileSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} role={role}/>
    </>
  )
}

export default App