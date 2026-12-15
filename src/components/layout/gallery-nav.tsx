"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GALLERIES } from "@/lib/galleries";
import { cn } from "@/lib/utils";

const MENUS = [
  { href: "/", label: "전체갤러리" },
  ...GALLERIES.map((g) => ({ href: `/gallery/${g.id}`, label: g.name })),
];

export function GalleryNav() {
  const pathname = usePathname();
  return (
    <nav className="flex max-w-full justify-center gap-2 overflow-x-auto md:gap-4">
      {MENUS.map((menu) => {
        const active = pathname === menu.href;
        return (
          <Link
            key={menu.href}
            href={menu.href}
            className={cn(
              "whitespace-nowrap rounded-md px-4 py-1.5 text-sm transition-colors",
              active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted",
            )}
          >
            {menu.label}
          </Link>
        );
      })}
    </nav>
  );
}
