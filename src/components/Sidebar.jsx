import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Folder,
  Share2,
  Clock3,
  ShieldCheck,
} from 'lucide-react'

const navigation = [
  { name: 'Overview', path: '/', icon: LayoutDashboard },
  { name: 'My Files', path: '/my-files', icon: Folder },
  { name: 'Shared With Me', path: '/shared-files', icon: Share2 },
  { name: 'Activity', path: '/integrity-logs', icon: Clock3 },
]

export default function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-20 flex w-64 flex-col border-r border-[#e6e9e4] bg-white px-6 py-7">
      <div className="mb-14 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#245c45] text-white">
          <ShieldCheck size={21} />
        </div>

        <div>
          <h1 className="text-lg font-semibold tracking-tight text-[#202923]">
            SecureShare
          </h1>
          <p className="text-xs text-[#89928a]">Private file workspace</p>
        </div>
      </div>

      <p className="mb-4 px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9aa29a]">
        Workspace
      </p>

      <nav className="space-y-1">
        {navigation.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-colors ${
                  isActive
                    ? 'bg-[#edf3ee] font-semibold text-[#245c45]'
                    : 'text-[#69736b] hover:bg-[#f6f7f3] hover:text-[#202923]'
                }`
              }
            >
              <Icon size={18} strokeWidth={1.8} />
              {item.name}
            </NavLink>
          )
        })}
      </nav>

      <div className="mt-auto border-t border-[#edf0eb] pt-5">
        <div className="flex items-center gap-3 px-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e9eee8] text-sm font-semibold text-[#245c45]">
            A
          </div>
          <div>
            <p className="text-sm font-medium text-[#303a32]">Account</p>
            <p className="text-xs text-[#89928a]">Personal workspace</p>
          </div>
        </div>
      </div>
    </aside>
  )
}