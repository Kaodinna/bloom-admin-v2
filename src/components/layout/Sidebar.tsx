'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV_ITEMS } from '@/lib/data'
import type { NavItem } from '@/types'

// ── Icons ──────────────────────────────────────────────────
function GridIcon()      { return <svg className="w-[15px] h-[15px]" viewBox="0 0 16 16" fill="currentColor"><rect x="1" y="1" width="6" height="6" rx="1.5"/><rect x="9" y="1" width="6" height="6" rx="1.5"/><rect x="1" y="9" width="6" height="6" rx="1.5"/><rect x="9" y="9" width="6" height="6" rx="1.5"/></svg> }
function ClockIcon()     { return <svg className="w-[15px] h-[15px]" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="8" cy="8" r="6"/><path d="M8 4v4l2.5 2"/></svg> }
function ListIcon()      { return <svg className="w-[15px] h-[15px]" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 4h12M2 8h8M2 12h5"/></svg> }
function UsersIcon()     { return <svg className="w-[15px] h-[15px]" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="8" cy="5" r="3"/><path d="M2 14c0-3.3 2.7-6 6-6s6 2.7 6 6"/></svg> }
function CommunityIcon() { return <svg className="w-[15px] h-[15px]" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 11V7a5 5 0 0 1 10 0v4"/><rect x="1" y="11" width="3" height="3" rx="1"/><rect x="12" y="11" width="3" height="3" rx="1"/></svg> }
function LeafIcon()      { return <svg className="w-[15px] h-[15px]" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 2c-2 0-5 1.5-5 7 0 3.3 2 5 5 5s5-1.7 5-5c0-5.5-3-7-5-7z"/></svg> }
function BoltIcon()      { return <svg className="w-[15px] h-[15px]" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 12l4-5 3 3 5-7"/></svg> }
function BellIcon()      { return <svg className="w-[15px] h-[15px]" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 2a5 5 0 0 0-5 5v3l-1 2h12l-1-2V7a5 5 0 0 0-5-5z"/><path d="M6.5 13.5a1.5 1.5 0 0 0 3 0"/></svg> }
function ChartIcon()     { return <svg className="w-[15px] h-[15px]" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 12l4-5 3 3 5-7"/></svg> }
function GearIcon()      { return <svg className="w-[15px] h-[15px]" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="8" cy="8" r="2.5"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3.05 3.05l1.41 1.41M11.54 11.54l1.41 1.41M3.05 12.95l1.41-1.41M11.54 4.46l1.41-1.41"/></svg> }
function StarIcon()      { return <svg className="w-[15px] h-[15px]" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 2l1.5 3 3.5.5-2.5 2.5.5 3.5L8 10l-3 1.5.5-3.5L3 5.5 6.5 5z"/></svg> }
function CodeIcon()      { return <svg className="w-[15px] h-[15px]" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 2L2 8l3 6M11 2l3 6-3 6"/></svg> }
function ExitIcon()      { return <svg className="w-[13px] h-[13px]" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 2H3a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3M11 11l3-3-3-3M14 8H6"/></svg> }

const ICON_MAP: Record<string, React.FC> = {
  grid: GridIcon, clock: ClockIcon, list: ListIcon, users: UsersIcon,
  community: CommunityIcon, leaf: LeafIcon, bolt: BoltIcon, bell: BellIcon,
  chart: ChartIcon, gear: GearIcon, star: StarIcon, code: CodeIcon,
}

function NavLink({ item, isActive }: { item: NavItem; isActive: boolean }) {
  const Icon = ICON_MAP[item.iconKey] ?? GridIcon

  const baseClass = 'flex items-center gap-[9px] px-[11px] py-2 rounded-[9px] cursor-pointer text-[.845rem] font-medium transition-all duration-150 mb-[1px] select-none'

  const activeClass = item.isTimeline
    ? 'bg-gradient-to-br from-gold to-[#B8872A] text-white shadow-gold border border-transparent'
    : 'bg-gold text-white'

  const inactiveClass = item.isTimeline
    ? 'text-ink-mid hover:bg-gold-dim hover:text-brown border border-transparent hover:border-gold-light'
    : 'text-ink-mid hover:bg-gold-dim hover:text-brown'

  return (
    <Link href={item.href} className={`${baseClass} ${isActive ? activeClass : inactiveClass}`}>
      <span className={`flex-shrink-0 flex ${isActive ? 'opacity-100' : 'opacity-[0.6]'}`}>
        <Icon />
      </span>
      {item.label}
      {item.badge && (
        <span className="ml-auto bg-rust text-white text-[.57rem] font-bold px-1.5 py-px rounded-[20px] min-w-[18px] text-center">
          {item.badge}
        </span>
      )}
    </Link>
  )
}

export function Sidebar() {
  const pathname = usePathname()

  const sections: string[] = []
  NAV_ITEMS.forEach(i => { if (!sections.includes(i.section)) sections.push(i.section) })

  return (
    <aside className="w-[238px] min-h-screen bg-ivory border-r border-cream-dark flex flex-col fixed top-0 left-0 bottom-0 z-[100] overflow-y-auto scrollbar-none">
      {/* Logo */}
      <div className="px-5 pt-[22px] pb-[18px] border-b border-cream-dark">
        <div className="font-serif text-[1.55rem] text-gold tracking-[-0.5px] leading-none">Bloom</div>
        <div className="text-[.62rem] text-ink-soft font-medium tracking-[2px] uppercase mt-[3px]">Admin Portal</div>
      </div>

      {/* Engine badge */}
      <div className="mx-3 mt-3 bg-gradient-to-br from-gold-dim to-[#FDF8EF] border border-gold-light rounded-[10px] p-[10px_12px] flex items-center gap-2">
        <div className="w-[7px] h-[7px] bg-sage rounded-full pulse-dot flex-shrink-0" />
        <div>
          <div className="text-[.68rem] font-semibold text-brown leading-[1.3]">AI Timeline Engine</div>
          <div className="text-[.6rem] text-ink-soft mt-[1px]">Running · 12,847 timelines active</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-[12px_10px]">
        {sections.map(section => (
          <div key={section}>
            <div className="text-[.6rem] font-bold tracking-[2px] uppercase text-ink-xs px-[10px] pt-3 pb-[5px]">
              {section}
            </div>
            {NAV_ITEMS.filter(i => i.section === section).map(item => (
              <NavLink
                key={item.href}
                item={item}
                isActive={pathname === item.href || (pathname === '/' && item.href === '/dashboard')}
              />
            ))}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-[18px] py-[14px] border-t border-cream-dark">
        <button className="flex items-center gap-2 text-[.77rem] font-semibold text-ink-soft hover:bg-cream-dark hover:text-ink cursor-pointer px-[11px] py-[7px] rounded-lg transition-all bg-transparent border-none w-full font-sans">
          <ExitIcon />
          Exit Admin
        </button>
      </div>
    </aside>
  )
}
