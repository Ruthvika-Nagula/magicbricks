import { FiHome, FiHelpCircle, FiMenu, FiSearch, FiTool } from 'react-icons/fi'
import Button from './Button'

const Navbar = () => (
  <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500 text-lg font-semibold text-white">MB</div>
        <div>
          <p className="text-lg font-semibold text-slate-800">MagicBricks</p>
          <p className="text-xs text-slate-500">Post Property</p>
        </div>
      </div>
      <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
        <a href="#" className="transition hover:text-red-500">Buy</a>
        <a href="#" className="transition hover:text-red-500">Rent</a>
        <a href="#" className="transition hover:text-red-500">Sell</a>
        <a href="#" className="flex items-center gap-1 transition hover:text-red-500"><FiTool /> Tools</a>
        <a href="#" className="transition hover:text-red-500">Home Loans</a>
        <a href="#" className="transition hover:text-red-500">Blog</a>
        <a href="#" className="flex items-center gap-1 transition hover:text-red-500"><FiHelpCircle /> Help</a>
      </nav>
      <div className="flex items-center gap-3">
        <Button variant="secondary" className="hidden sm:inline-flex">
          <span className="flex items-center gap-2"><FiSearch /> Search</span>
        </Button>
        <Button>Post Property</Button>
        <button className="rounded-full border border-slate-200 p-2 text-slate-600 md:hidden">
          <FiMenu />
        </button>
      </div>
    </div>
  </header>
)

export default Navbar
