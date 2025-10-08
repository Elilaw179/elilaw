'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { ModeToggle } from './mode-toggle';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export default function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={cn(
      "sticky top-0 z-40 w-full transition-all duration-300",
      isScrolled ? "bg-background/80 backdrop-blur-sm border-b border-border" : "bg-transparent"
    )}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Link href="#home" className="flex items-center gap-2">
            <Image src="/icon.png" alt="Elisha Lawrence Sunday logo" width={32} height={32} className="rounded-md" />
            <span className="text-xl font-bold tracking-wider text-foreground font-headline">
              Elisha Lawrence Sunday
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Button key={link.name} variant="ghost" asChild>
                <Link href={link.href}>{link.name}</Link>
              </Button>
            ))}
             <Button asChild className="bg-primary hover:bg-primary/80">
                <Link href="#contact">Hire Me</Link>
              </Button>
              <ModeToggle />
          </nav>

          {/* Mobile Navigation */}
          <div className="md:hidden flex items-center gap-2">
            <ModeToggle />
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col h-full p-6">
                  <div className="flex justify-between items-center mb-8">
                     <Link href="#home" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                        <Image src="/icon.png" alt="Elisha Lawrence Sunday logo" width={32} height={32} className="rounded-md" />
                        <span className="text-xl font-bold tracking-wider text-foreground font-headline">
                          Elisha Lawrence Sunday
                        </span>
                      </Link>
                      <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)}>
                        <X className="h-6 w-6" />
                        <span className="sr-only">Close menu</span>
                      </Button>
                  </div>

                  <div className="flex flex-col gap-4">
                    {navLinks.map((link) => (
                      <Button
                        key={link.name}
                        variant="ghost"
                        className="text-lg justify-start"
                        asChild
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <Link href={link.href}>{link.name}</Link>
                      </Button>
                    ))}
                  </div>
                  <div className="mt-auto">
                    <Button asChild className="w-full bg-primary hover:bg-primary/80" onClick={() => setMobileMenuOpen(false)}>
                        <Link href="#contact">Hire Me</Link>
                    </Button>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
