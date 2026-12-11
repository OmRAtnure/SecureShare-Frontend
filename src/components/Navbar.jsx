import { Bell, Search } from 'lucide-react'
import { useLocation } from 'react-router-dom'

const pageTitles = {
  '/': 'Overview',
  '/my-files': 'My Files',
  '/shared-files': 'Shared With Me',
  '/integrity-logs': 'Activity',
  '/upload': 'Upload File',
}

export default function Navbar() {
  const location = useLocation()
  const title = pageTitles[location.pathname] || 'SecureShare'

  return (
    <header className="flex h-[76px] items-center justify-between border-b border-[#e6e9e4] bg-white px-8">
      <div>
        <p className="text-sm font-medium text-[#303a32]">{title}</p>
        <p className="mt-0.5 text-xs text-[#89928a]">
          Your secure file workspace
        </p>
      </div>

      <div className="flex items-center gap-5">
        <button
          aria-label="Search"
          className="text-[#788179] transition hover:text-[#245c45]"
        >
          <Search size={19} strokeWidth={1.8} />
        </button>

        <button
          aria-label="Notifications"
          className="text-[#788179] transition hover:text-[#245c45]"
        >
          <Bell size={19} strokeWidth={1.8} />
        </button>

        <div className="h-8 w-px bg-[#e6e9e4]" />

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e9eee8] text-sm font-semibold text-[#245c45]">
          A
        </div>
      </div>
    </header>
  )
}