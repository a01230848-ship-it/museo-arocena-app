import Link from 'next/link'

export default function BottomNav({ active }: { active: 'carta' | 'reservacion' }) {
  return (
    <nav className="fixed bottom-0 w-full z-50 pb-safe bg-[#0d0e10]/90 backdrop-blur-xl shadow-[0_-1px_16px_rgba(0,0,0,0.6)]">
      <div className="flex justify-around items-center h-16 px-2">
        <Link
          href="/"
          className={`flex flex-col items-center justify-center min-w-[44px] min-h-[44px] px-2 transition-colors ${
            active === 'carta' ? 'text-primary font-semibold' : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined text-[22px]">restaurant_menu</span>
          <span className="text-[10px] tracking-wider uppercase mt-1">Carta &amp; Arte</span>
        </Link>
        <Link
          href="/reservacion"
          className={`flex flex-col items-center justify-center min-w-[44px] min-h-[44px] px-2 transition-colors ${
            active === 'reservacion' ? 'text-primary font-semibold' : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined text-[22px]">calendar_month</span>
          <span className="text-[10px] tracking-wider uppercase mt-1">Reservar</span>
        </Link>
      </div>
    </nav>
  )
}
