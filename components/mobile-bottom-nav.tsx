"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, BookOpen, Mail, User, LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface TabItem {
    icon: LucideIcon
    label: string
    href: string
    badge?: number
}

const tabs: TabItem[] = [
    {
        icon: Home,
        label: "Home",
        href: "/",
    },
    {
        icon: BookOpen,
        label: "Courses",
        href: "/courses",
    },
    {
        icon: Mail,
        label: "Contact",
        href: "/contact",
    },
    {
        icon: User,
        label: "About",
        href: "/about",
    },
]

export function MobileBottomNav() {
    const pathname = usePathname()

    return (
        <>
            {/* Spacer to prevent content from being hidden behind fixed nav */}
            <div className="h-20 md:hidden" />

            {/* Bottom Navigation - Only visible on mobile */}
            <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-t border-border md:hidden">
                <div className="flex items-center justify-around h-16 px-2">
                    {tabs.map((tab) => {
                        const isActive = pathname === tab.href ||
                            (tab.href !== "/" && pathname.startsWith(tab.href))
                        const Icon = tab.icon

                        return (
                            <Link
                                key={tab.href}
                                href={tab.href}
                                className={cn(
                                    "flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-xl transition-all duration-200 min-w-[64px] relative",
                                    isActive
                                        ? "text-primary"
                                        : "text-muted-foreground hover:text-foreground"
                                )}
                            >
                                {/* Active indicator */}
                                {isActive && (
                                    <span className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary rounded-full" />
                                )}

                                {/* Icon with badge */}
                                <div className="relative">
                                    <Icon
                                        size={22}
                                        className={cn(
                                            "transition-transform duration-200",
                                            isActive && "scale-110"
                                        )}
                                    />
                                    {tab.badge && tab.badge > 0 && (
                                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                                            {tab.badge > 9 ? "9+" : tab.badge}
                                        </span>
                                    )}
                                </div>

                                {/* Label */}
                                <span className={cn(
                                    "text-[11px] font-medium transition-all duration-200",
                                    isActive && "font-semibold"
                                )}>
                                    {tab.label}
                                </span>

                                {/* Background highlight on active */}
                                {isActive && (
                                    <span className="absolute inset-0 bg-primary/5 rounded-xl -z-10" />
                                )}
                            </Link>
                        )
                    })}
                </div>

                {/* Safe area for devices with home indicator */}
                <div className="h-safe-area-inset-bottom bg-background" />
            </nav>
        </>
    )
}
