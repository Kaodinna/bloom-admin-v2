'use client'

import Link from 'next/link'

export function Topbar() {
  return (
    <header className="bg-ivory border-b border-cream-dark flex items-center gap-[14px] px-[26px] h-[58px] sticky top-0 z-50">
      {/* Search */}
      <div className="flex items-center gap-2 bg-cream border border-cream-dark rounded-[9px] px-[13px] py-[7px] flex-1 max-w-[380px] focus-within:border-gold transition-colors">
        <svg className="w-3 h-3 text-ink-soft flex-shrink-0" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="7" cy="7" r="4.5"/><path d="M11 11l3 3"/>
        </svg>
        <input
          type="text"
          placeholder="Search users, protocols, timeline events…"
          className="bg-transparent border-none outline-none font-sans text-[.82rem] text-ink w-full placeholder:text-ink-soft"
        />
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-[9px] ml-auto">
        {/* Bell */}
        <Link
          href="/notifications"
          className="w-[34px] h-[34px] rounded-[8px] border border-cream-dark bg-ivory flex items-center justify-center cursor-pointer text-ink-mid hover:bg-cream relative transition-colors"
        >
          <svg className="w-[13px] h-[13px]" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M8 2a5 5 0 0 0-5 5v3l-1 2h12l-1-2V7a5 5 0 0 0-5-5z"/>
            <path d="M6.5 13.5a1.5 1.5 0 0 0 3 0"/>
          </svg>
          <span className="absolute top-[6px] right-[6px] w-[6px] h-[6px] bg-rust rounded-full border-2 border-ivory" />
        </Link>

        {/* Admin pill */}
        <div className="flex items-center gap-[7px] px-[11px] pl-1 py-1 bg-cream border border-cream-dark rounded-full cursor-pointer hover:bg-cream-dark transition-colors">
          <div className="w-[26px] h-[26px] bg-gold rounded-full flex items-center justify-center text-[.65rem] font-bold text-white">AU</div>
          <div>
            <div className="text-[.78rem] font-semibold text-ink-mid">Admin User</div>
            <div className="text-[.6rem] text-ink-soft">Super Admin</div>
          </div>
        </div>
      </div>
    </header>
  )
}
