"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LogIn, Menu, UserPlus, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import Logo from '@/components/ui/logo';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/utils/theme-toggle';
import { Skeleton } from '../ui/skeleton';

const navLinks = [
  { href: '/community', label: 'Community' },
  { href: '/jobs', label: 'Jobs' },
  { href: '/projects', label: 'Projects' },
  { href: '/articles', label: 'Articles' },
  { href: '/about', label: 'About' },
];

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const AuthButtons = () => (
    <>
      <Button asChild>
          <Link href="/register">
              <UserPlus className="mr-2 h-4 w-4" />
              Register
          </Link>
      </Button>
      <Button asChild>
          <Link href="/login">
              <LogIn className="mr-2 h-4 w-4"/>
              Login
          </Link>
      </Button>
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white dark:bg-black text-black dark:text-white transition-colors duration-300">
      <div className="container flex h-20 items-center">
        <div className="flex items-center gap-2 mr-auto">
          <Link href="/" className="flex items-center gap-2">
            <Logo />
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl lg:text-3xl font-semibold font-headline">sthāpati</span>
              <span className="text-xs text-muted-foreground -mt-1">The Master Creator</span>
            </div>
          </Link>
        </div>
        
        <nav className="hidden md:flex items-center justify-center gap-6 lg:gap-8 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => (
            <Link
                key={link.label}
                href={link.href}
                className={cn(
                  'font-semibold leading-snug hover:text-primary transition-colors',
                  'text-lg',
                  pathname === link.href ? 'text-primary' : 'text-muted-foreground'
                )}
            >
                {link.label}
            </Link>
            ))}
        </nav>
        
        <div className="flex items-center justify-end gap-3 ml-auto">
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open menu">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="pr-0 w-full">
                <div className="flex justify-between items-center p-4 border-b">
                   <Logo />
                   <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)} aria-label="Close menu">
                      <X className="h-6 w-6" />
                   </Button>
                </div>
                <nav className="flex flex-col items-center space-y-4 p-4 mt-4">
                  {navLinks.map((link) => (
                    <Button
                      key={link.label}
                      variant="link"
                      asChild
                      className={cn("text-xl", pathname === link.href ? 'font-bold text-primary' : 'text-foreground')}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Link href={link.href}>{link.label}</Link>
                    </Button>
                  ))}
                  <div className="pt-6 border-t w-full flex flex-col items-center space-y-3 mt-4">
                      <>
                        <Button asChild className="w-4/5" onClick={() => setIsMobileMenuOpen(false)}><Link href="/login">Login</Link></Button>
                        <Button asChild className="w-4/5" onClick={() => setIsMobileMenuOpen(false)}><Link href="/register">Register</Link></Button>
                      </>
                      <div className="pt-4">
                         <ThemeToggle />
                      </div>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>

          <div className="hidden md:flex items-center justify-end flex-1">
             <div className="flex items-center gap-3">
              <AuthButtons />
              <ThemeToggle />
          </div>
          </div>
        </div>
      </div>
    </header>
  );
}
