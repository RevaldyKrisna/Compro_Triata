import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { Menu, X, Droplet } from "lucide-react"
import logo from "../assets/img/icon.gif";

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navClass = (path) =>
    location.pathname === path
      ? "text-emerald-400 font-medium"
      : "text-gray-300 hover:text-emerald-400 transition-colors"

  return (
    <nav className={`fixed w-full z-50 px-6 py-4 transition-all duration-700 ease-out ${scrolled ? "" : "bg-emerald-950"}`}>
      <div className={`flex justify-between items-center transition-all duration-700 ease-out bg-emerald-950/80 backdrop-blur-lg border rounded-2xl ${
        scrolled
          ? "max-w-7xl mx-auto px-6 py-4 border-emerald-800/50 shadow-2xl"
          : "px-6 py-4 border-emerald-800/0"
      }`}>

        <Link to="/" className="flex items-center gap-3">
          <img
            src={logo}
            alt="PT. Triata Mulia logo"
            className="w-10 h-10 rounded-lg object-cover"
          />
          <div>
            <h1 className="font-bold text-emerald-50 text-lg">PT. Triata Mulia</h1>
            <p className="text-xs text-emerald-200">Environmental Solutions</p>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8 ml-auto">
          <Link to="/" className={navClass("/")}>Beranda</Link>
          <Link to="/services" className={navClass("/services")}>Pelayanan</Link>
          <Link to="/management" className={navClass("/management")}>Pengelolaan</Link>
          <Link to="/cleaning" className={navClass("/cleaning")}>Pembersihan</Link>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden text-emerald-300 ml-auto">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="absolute top-full left-6 right-6 mt-2 px-6 py-4 space-y-3 bg-emerald-950/95 backdrop-blur-lg border border-emerald-800/50 rounded-2xl shadow-2xl">
          <Link onClick={() => setOpen(false)} to="/" className="block py-2 text-gray-300 hover:text-emerald-400">Beranda</Link>
          <Link onClick={() => setOpen(false)} to="/services" className="block py-2 text-gray-300 hover:text-emerald-400">Pelayanan</Link>
          <Link onClick={() => setOpen(false)} to="/management" className="block py-2 text-gray-300 hover:text-emerald-400">Pengelolaan</Link>
          <Link onClick={() => setOpen(false)} to="/cleaning" className="block py-2 text-gray-300 hover:text-emerald-400">Pembersihan</Link>
        </div>
      )}
    </nav>
  )
}

export default Navbar
