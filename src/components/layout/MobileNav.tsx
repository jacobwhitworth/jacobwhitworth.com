import * as React from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NAV_ITEMS, SITE } from "@/config/site";
import { cn } from "@/lib/utils";

interface MobileNavProps {
  pathname: string;
}

export function MobileNav({ pathname }: MobileNavProps) {
  const [open, setOpen] = React.useState(false);

  // Close sheet cleanly if viewport widens into desktop navigation
  React.useEffect(() => {
    const mq = window.matchMedia("(width >= 48rem)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="nav"
            className="-mr-2 md:hidden"
            aria-label="Open navigation menu"
          />
        }
      >
        <span>Menu</span>
        <Menu className="size-4.5" strokeWidth={1.75} aria-hidden="true" />
      </SheetTrigger>

      <SheetContent>
        <SheetTitle className="sr-only">Site navigation</SheetTitle>
        <SheetDescription className="sr-only">
          Primary links for {SITE.name}
        </SheetDescription>

        <div className="flex min-h-full flex-col justify-between">
          <div className="w-full">
            <div className="px-6">
              <div className="flex h-17 items-center justify-between">
                <a
                  href="/"
                  aria-current={pathname === "/" ? "page" : undefined}
                  onClick={close}
                  className="-ml-2 inline-flex h-11 items-center px-2 text-lg font-medium tracking-[-0.02em] text-foreground"
                >
                  {SITE.name}
                </a>
                <SheetClose
                  render={
                    <Button variant="ghost" size="nav" className="-mr-2" />
                  }
                >
                  <span>Close</span>
                  <X
                    className="size-4.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </SheetClose>
              </div>
              <Separator />
            </div>

            <nav aria-label="Mobile" className="px-6 pt-8 pb-6">
              <ul>
                {NAV_ITEMS.map((item) => {
                  const active = !item.external && pathname === item.href;
                  return (
                    <li key={item.href}>
                      {item.external ? (
                        <ExternalLink
                          href={item.href}
                          label={item.label}
                          onClick={close}
                          className="flex min-h-17 items-center justify-between py-3 text-2xl font-normal tracking-[-0.012em] text-foreground transition-colors hover:text-primary"
                          iconClassName="size-4.5 shrink-0 text-muted-foreground"
                        />
                      ) : (
                        <a
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          onClick={close}
                          className={cn(
                            "flex min-h-17 items-center justify-between py-3 text-2xl font-normal tracking-[-0.012em] transition-colors hover:text-primary",
                            active ? "text-primary" : "text-foreground",
                          )}
                        >
                          <span>{item.label}</span>
                          <ArrowRight
                            className={cn(
                              "size-4.5 shrink-0",
                              active ? "text-primary" : "text-muted-foreground",
                            )}
                            strokeWidth={1.7}
                            aria-hidden="true"
                          />
                        </a>
                      )}
                      <Separator />
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="w-full border-t border-border bg-secondary px-6 py-6">
            <p className="text-sm text-muted-foreground">{SITE.copyright}</p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
