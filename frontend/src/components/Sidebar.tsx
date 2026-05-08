import { useNavigate, useLocation } from 'react-router-dom'
import {
  FolderOpen,
  Tag,
  Clock,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from 'lucide-react'
import AppLogo from './AppLogo'
import AppAvatar from './AppAvatar'
import { store } from '../data/store'
import { useState } from 'react'

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const user = store.getUser()
  const [recentNotes] = useState(() => store.getNotes().slice(0, 5))
  const folders = store.getFolders().slice(0, 5)

  const isActive = (path: string) => location.pathname === path

  return (
    <aside
      className={`h-screen bg-white border-r border-border flex flex-col flex-shrink-0 transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[width] ${
        collapsed ? '' : 'w-60'
      }`}
      style={
        collapsed
          ? { width: '88px', minWidth: '0', flexBasis: '88px' }
          : { width: '240px' }
      }
    >
      <div className={`flex items-center ${collapsed ? 'px-3 py-4 justify-between' : 'p-4 justify-between'}`}>
        {!collapsed && <AppLogo size={24} />}
        {collapsed && <AppAvatar size={32} frame="dark-square" />}
        <button
          className={`btn-ghost !p-1.5 !rounded-lg ${collapsed ? 'mr-0' : 'mr-2'}`}
          onClick={onToggle}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {!collapsed && (
        <div className="px-4 pb-4">
          <div
            className="flex items-center gap-3 p-3 bg-mint-50 rounded-2xl cursor-pointer hover:bg-mint-100 transition-colors"
            onClick={() => navigate('/profile-card')}
          >
            <AppAvatar size={36} frame="dark-square" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-primary truncate">{user.name}</p>
              <p className="text-xs text-text-secondary">学习阶段</p>
            </div>
          </div>
        </div>
      )}

      <nav className="flex-1 px-3 space-y-1 overflow-y-auto scrollbar-thin">
        <button
          className={`w-full ${isActive('/home') ? 'sidebar-item-active' : 'sidebar-item'}`}
          onClick={() => navigate('/home')}
        >
          <FolderOpen size={18} />
          {!collapsed && <span>文件夹</span>}
        </button>

        <button
          className={`w-full ${isActive('/search') ? 'sidebar-item-active' : 'sidebar-item'}`}
          onClick={() => navigate('/search')}
        >
          <Tag size={18} />
          {!collapsed && <span>标签检索</span>}
        </button>

        {!collapsed && (
          <>
            <div className="pt-4 pb-1 px-2">
              <p className="text-xs font-medium text-text-secondary/60 uppercase tracking-wider">
                文件夹
              </p>
            </div>
            {folders.map((f) => (
              <button
                key={f.id}
                className={`w-full ${isActive(`/folder/${f.id}`) ? 'sidebar-item-active' : 'sidebar-item'}`}
                onClick={() => navigate(`/folder/${f.id}`)}
              >
                <FolderOpen size={16} />
                <span className="flex-1 truncate text-left">{f.name}</span>
                <span className="text-xs text-text-secondary/60">{f.noteCount}</span>
              </button>
            ))}
          </>
        )}

        {!collapsed && (
          <>
            <div className="pt-4 pb-1 px-2">
              <p className="text-xs font-medium text-text-secondary/60 uppercase tracking-wider">
                近期笔记
              </p>
            </div>
            {recentNotes.map((n) => (
              <button
                key={n.id}
                className={`w-full sidebar-item`}
                onClick={() => navigate(`/note/${n.id}`)}
              >
                <Clock size={16} />
                <span className="flex-1 truncate text-left">{n.title}</span>
              </button>
            ))}
          </>
        )}
      </nav>

      <div className="p-3 border-t border-border">
        <button
          className={`w-full sidebar-item ${isActive('/settings') ? 'sidebar-item-active' : ''}`}
          onClick={() => navigate('/settings')}
        >
          <Settings size={18} />
          {!collapsed && <span>设置</span>}
        </button>
        <button
          className="w-full sidebar-item text-text-secondary/60"
          onClick={() => {
            store.resetData()
            navigate('/login')
          }}
        >
          <LogOut size={18} />
          {!collapsed && <span>退出</span>}
        </button>
      </div>
    </aside>
  )
}
