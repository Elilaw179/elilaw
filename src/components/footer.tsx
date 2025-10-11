'use client';
import { Github, Linkedin, Twitter, Facebook, Instagram } from 'lucide-react';
import Link from 'next/link';
import { Button } from './ui/button';
import { motion } from 'framer-motion';

const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com',
    icon: <Github className="h-5 w-5" />,
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com',
    icon: <Linkedin className="h-5 w-5" />,
  },
  {
    name: 'Twitter',
    url: 'https://twitter.com',
    icon: <Twitter className="h-5 w-5" />,
  },
  {
    name: 'Facebook',
    url: 'https://facebook.com',
    icon: <Facebook className="h-5 w-5" />,
  },
  {
    name: 'Instagram',
    url: 'https://instagram.com',
    icon: <Instagram className="h-5 w-5" />,
  },
];

export default function Footer() {
  return (
    <motion.footer 
      className="bg-card"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Elisha Lawrence Sunday. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            {socialLinks.map((link) => (
              <Button
                key={link.name}
                variant="ghost"
                size="icon"
                asChild
                aria-label={link.name}
              >
                <Link href={link.url} target="_blank" rel="noopener noreferrer">
                  {link.icon}
                </Link>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
