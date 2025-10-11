'use client';

import { Button } from '@/components/ui/button';
import { ArrowDown, Download, MoveRight } from 'lucide-react';
import Link from 'next/link';
import { motion, useAnimation } from 'framer-motion';
import { useEffect } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

const nameVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      damping: 12,
      stiffness: 100,
    },
  },
};

export default function HeroSection() {
  const name = "Elisha Sunday";
  const controls = useAnimation();
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-background');

  useEffect(() => {
    const sequence = async () => {
      // Initial animation
      await controls.start("visible");
      
      // Loop
      while (true) {
        await new Promise(resolve => setTimeout(resolve, 5000));
        await controls.start("hidden");
        await new Promise(resolve => setTimeout(resolve, 500));
        await controls.start("visible");
      }
    };
    sequence();
  }, [controls]);
  
  return (
    <section id="home" className="relative h-dvh min-h-[600px] flex items-center justify-center text-center overflow-hidden">
       {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-background z-10 opacity-80"></div>
      <motion.div 
        className="absolute inset-0 bg-grid-white/[0.05] z-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.5 }}
        style={{
          maskImage: 'radial-gradient(ellipse at center, transparent 20%, black)'
        }}
      ></motion.div>
      <div className="container relative z-20 px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="max-w-3xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate={controls}
        >
          <motion.h1 
            className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl font-headline"
            variants={containerVariants}
          >
            {name.split('').map((char, index) => (
              <motion.span key={`${char}-${index}`} variants={nameVariants} className="inline-block">
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </motion.h1>
          <motion.p 
            className="mt-6 text-xl text-primary font-semibold tracking-wide"
            variants={itemVariants}
          >
            Software Engineer
          </motion.p>
          <motion.p 
            className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground md:text-xl"
            variants={itemVariants}
          >
            Crafting elegant and efficient solutions for the modern web, turning complex problems into beautiful, intuitive applications.
          </motion.p>
          <motion.div 
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            variants={itemVariants}
          >
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="#projects">
                View My Work <MoveRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="/elisha-lawrence-resume.pdf" download>
                Download CV <Download className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 0.5 }}
      >
        <Link href="#about" aria-label="Scroll to about section">
          <ArrowDown className="h-8 w-8 text-muted-foreground animate-bounce" />
        </Link>
      </motion.div>
    </section>
  );
}
