import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Crown, Menu, Search, User } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";

export default function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: "Tools", href: "/tools" },
    { name: "Services", href: "/services" },
    { name: "Mentors", href: "/mentors" },
    { name: "Income Blueprint", href: "/blueprint" },
    { name: "Calculators", href: "/calculators" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link href="/">
            <div className="flex items-center gap-2 font-bold text-xl cursor-pointer" data-testid="link-home">
              <div className="bg-primary text-primary-foreground rounded-md p-1.5">
                <span className="font-bold">O</span>
              </div>
              <span>Oorgin</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={location === item.href ? "secondary" : "ghost"}
                  size="sm"
                  data-testid={`link-nav-${item.name.toLowerCase().replace(" ", "-")}`}
                >
                  {item.name}
                </Button>
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search..."
                className="pl-8 w-48 lg:w-64"
                data-testid="input-header-search"
              />
            </div>
            
            <Link href="/premium">
              <Button variant="default" size="sm" className="gap-1" data-testid="button-premium">
                <Crown className="h-4 w-4" />
                Premium
              </Button>
            </Link>

            <Link href="/login">
              <Button variant="ghost" size="icon" data-testid="button-login">
                <User className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" data-testid="button-mobile-menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <div className="flex flex-col gap-4 mt-8">
                <Input
                  type="search"
                  placeholder="Search..."
                  className="w-full"
                  data-testid="input-mobile-search"
                />
                
                <nav className="flex flex-col gap-1">
                  {navigation.map((item) => (
                    <Link key={item.href} href={item.href}>
                      <Button
                        variant={location === item.href ? "secondary" : "ghost"}
                        className="w-full justify-start"
                        onClick={() => setMobileMenuOpen(false)}
                        data-testid={`link-mobile-${item.name.toLowerCase().replace(" ", "-")}`}
                      >
                        {item.name}
                      </Button>
                    </Link>
                  ))}
                </nav>

                <div className="flex flex-col gap-2 pt-4 border-t">
                  <Link href="/premium">
                    <Button variant="default" className="w-full gap-1" onClick={() => setMobileMenuOpen(false)} data-testid="button-mobile-premium">
                      <Crown className="h-4 w-4" />
                      Get Premium
                    </Button>
                  </Link>
                  
                  <Link href="/login">
                    <Button variant="outline" className="w-full" onClick={() => setMobileMenuOpen(false)} data-testid="button-mobile-login">
                      Sign In
                    </Button>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
