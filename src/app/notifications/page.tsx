'use client'

import React, { useState } from 'react'
import { NOTIFICATIONS } from '@/lib/data'
import { useToast } from '@/lib/toast'
import { PageHeader, Card } from '@/components/ui'
import Link from 'next/link'

export default function NotificationsPage() {
  const { toast } = useToast()
  const [notifs, setNotifs] = useState(NOTIFICATIONS)

  return (
    <>
      <PageHeader
        title="Notifications"
        sub="System alerts, AI anomalies, and admin messages"
        action={
          <button
            onClick={() => { setNotifs(p => p.map(n => ({ ...n, unread: false }))); toast('All marked as read', 'success') }}
            className="text-[.79rem] font-semibold border border-cream-dark text-ink-mid rounded-[9px] px-4 py-[7px] bg-transparent hover:bg-cream cursor-pointer font-sans transition-colors"
          >
            ✓ Mark all read
          </button>
        }
      />
      <Card>
        <div className="flex flex-col">
          {notifs.map((n, i) => (
            <div key={n.id} className={`flex items-start gap-[11px] py-3 ${i < notifs.length - 1 ? 'border-b border-cream' : ''}`}>
              <div className="w-[34px] h-[34px] rounded-[9px] flex items-center justify-center text-[.9rem] flex-shrink-0" style={{ background: n.iconBg }}>{n.icon}</div>
              <div className="flex-1">
                <div className={`font-semibold text-[.8rem] text-ink ${n.unread ? "before:content-[''] before:inline-block before:w-[5px] before:h-[5px] before:bg-gold before:rounded-full before:mr-[5px] before:align-middle" : ''}`}>
                  {n.title}
                </div>
                <div className="text-[.74rem] text-ink-soft mt-[1px] leading-[1.4]">{n.body}</div>
                <div className="text-[.64rem] text-ink-xs mt-[3px]">{n.time}</div>
              </div>
              {n.actionLabel && n.actionPage && (
                <Link href={n.actionPage} className="text-[.67rem] font-semibold border border-cream-dark text-ink-mid rounded-[7px] px-2 py-[3px] hover:bg-cream transition-colors no-underline whitespace-nowrap flex-shrink-0">
                  {n.actionLabel}
                </Link>
              )}
            </div>
          ))}
        </div>
      </Card>
    </>
  )
}
