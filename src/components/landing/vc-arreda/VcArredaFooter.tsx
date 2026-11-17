import Link from 'next/link'
import { sitePageLinks } from '@/lib/site-links'

export default function VcArredaFooter() {
    return (
        <footer className="relative z-10 border-t border-white/10 px-5 py-8 sm:px-8">
            <nav className="mx-auto flex max-w-5xl flex-wrap justify-center gap-x-6 gap-y-3">
                {sitePageLinks.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        className="text-sm text-white/70 transition-colors duration-300 hover:text-[#E6CC9B]"
                    >
                        {link.name}
                    </Link>
                ))}
            </nav>
        </footer>
    )
}
