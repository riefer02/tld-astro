import { navigationItems } from "@/lib/data/navigation";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { Menu, X } from "lucide-react";

export default function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          aria-label="Open navigation menu"
          className="fixed right-3 top-3 z-50 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border-none outline-none transition-all hover:scale-105 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 sm:right-4"
          style={{ backgroundColor: "var(--color-brand-green)" }}
        >
          <Menu
            className="h-7 w-7"
            style={{ color: "var(--color-brand-black)" }}
          />
        </button>
      </SheetTrigger>

      <SheetContent
        side="right"
        showCloseButton={false}
        className="w-full border-l-4 md:w-2/5 lg:w-1/4"
        style={{
          backgroundColor: "var(--color-brand-green)",
          borderColor: "var(--color-brand-black)",
        }}
      >
        {/* Screen reader accessible title */}
        <SheetTitle className="sr-only">Navigation Menu</SheetTitle>

        {/* Custom close button */}
        <SheetClose asChild>
          <button
            aria-label="Close navigation menu"
            className="absolute right-3 top-3 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border-none outline-none transition-all hover:scale-105 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
            style={{ backgroundColor: "var(--color-brand-green)" }}
          >
            <X
              className="h-7 w-7"
              style={{ color: "var(--color-brand-black)" }}
            />
          </button>
        </SheetClose>

        {/* Navigation Links */}
        <nav
          className="flex h-full flex-col items-center justify-center"
          aria-label="Main navigation"
        >
          <ul className="flex h-full w-full flex-col items-center justify-evenly p-4 list-none m-0">
            {navigationItems.map((item, index) => (
              <li key={index}>
                <SheetClose asChild>
                  <a
                    href={item.url}
                    className="block p-5 text-xl transition-all duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:rounded xl:text-2xl font-museo"
                    style={{ color: "var(--color-brand-black)" }}
                    aria-label={
                      item.url.startsWith("mailto:")
                        ? `Email us at ${item.label}`
                        : `Visit our ${item.label} page`
                    }
                  >
                    {item.label}
                  </a>
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
