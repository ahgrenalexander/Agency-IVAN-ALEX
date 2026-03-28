"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BoxIcon, MenuIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { buttonVariants } from "@/lib/button-variants";
import { mainNav, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const homeNav = [
  { href: "/servicios", label: "META AND GOOGLE ADS" },
  { href: "/casos", label: "Insights" },
] as const;

const navLinkClass =
  "inline-flex h-9 items-center rounded-lg px-3 text-sm font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-neutral-950/20";

const headerCtaClass = cn(
  "rounded-xl border-0 bg-emerald-500 px-4 text-white shadow-none",
  "hover:bg-emerald-600 focus-visible:ring-emerald-500/30"
);

function isHomeNavActive(pathname: string, href: string) {
  if (href === "/servicios") {
    return pathname === "/servicios" || pathname.startsWith("/servicios/");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto grid h-14 max-w-6xl grid-cols-[1fr_auto] items-center gap-3 px-4 sm:h-16 sm:px-6 md:grid-cols-[1fr_auto_1fr] md:gap-4">
        <Link
          href="/"
          className="flex items-center gap-2 justify-self-start text-neutral-950"
        >
          <BoxIcon className="size-7 shrink-0 stroke-[1.75]" aria-hidden />
          <span className="text-sm font-bold tracking-tight sm:text-base">
            {site.name.toUpperCase()}
          </span>
        </Link>

        {isHome ? (
          <NavigationMenu
            withPositioner={false}
            className="hidden max-w-none flex-none justify-self-center md:flex"
          >
            <NavigationMenuList className="gap-0 sm:gap-1">
              {homeNav.map((item) => (
                <NavigationMenuItem key={item.href}>
                  <NavigationMenuLink
                    active={isHomeNavActive(pathname, item.href)}
                    className={cn(
                      navLinkClass,
                      isHomeNavActive(pathname, item.href) &&
                        "bg-neutral-100 text-neutral-900"
                    )}
                    render={<Link href={item.href} />}
                  >
                    {item.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        ) : (
          <nav
            className="hidden items-center gap-1 justify-self-center md:flex"
            aria-label="Principal"
          >
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  buttonVariants({ variant: "ghost", size: "sm" }),
                  "text-muted-foreground",
                  pathname === item.href && "bg-muted text-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}

        <div className="flex items-center justify-end gap-2 justify-self-end">
          {isHome ? (
            <Button
              nativeButton={false}
              render={<Link href="/contacto" />}
              size="sm"
              className={cn(
                buttonVariants({ size: "sm" }),
                "hidden md:inline-flex",
                headerCtaClass
              )}
            >
              Start Growing
            </Button>
          ) : (
            <Link
              href="/contacto"
              className={cn(
                buttonVariants({ size: "sm" }),
                "hidden md:inline-flex",
                headerCtaClass
              )}
            >
              Solicitar diagnóstico
            </Link>
          )}

          <Sheet>
            <SheetTrigger
              className={cn(
                buttonVariants({ variant: "outline", size: "icon" }),
                "border-neutral-200 md:hidden"
              )}
              aria-label="Abrir menú"
            >
              <MenuIcon className="size-4" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(100%,20rem)]">
              <SheetHeader>
                <SheetTitle className="text-left">{site.name}</SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-1" aria-label="Móvil">
                {isHome
                  ? homeNav.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          buttonVariants({ variant: "ghost", size: "lg" }),
                          "justify-start text-neutral-700",
                          isHomeNavActive(pathname, item.href) && "bg-muted"
                        )}
                      >
                        {item.label}
                      </Link>
                    ))
                  : mainNav.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          buttonVariants({ variant: "ghost", size: "lg" }),
                          "justify-start",
                          pathname === item.href && "bg-muted"
                        )}
                      >
                        {item.label}
                      </Link>
                    ))}
                {isHome ? (
                  <Button
                    nativeButton={false}
                    render={<Link href="/contacto" />}
                    size="lg"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "mt-4 w-full justify-center",
                      headerCtaClass
                    )}
                  >
                    Start Growing
                  </Button>
                ) : (
                  <Link
                    href="/contacto"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "mt-4 w-full justify-center",
                      headerCtaClass
                    )}
                  >
                    Solicitar diagnóstico
                  </Link>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
