import { Button } from '@/components/ui/button';
import { ArrowDown, Download, MoveRight } from 'lucide-react';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section id="home" className="relative h-dvh min-h-[600px] flex items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 bg-background z-10 opacity-80"></div>
      <div 
        className="absolute inset-0 bg-grid-white/[0.05] z-0"
        style={{
          maskImage: 'radial-gradient(ellipse at center, transparent 20%, black)'
        }}
      ></div>
      <div className="container relative z-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto animate-fade-in-up">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl font-headline">
            Elisha Lawrence Sunday
          </h1>
          <p className="mt-6 text-xl text-primary font-semibold tracking-wide">
            Software Engineer
          </p>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground md:text-xl">
            Crafting elegant and efficient solutions for the modern web, turning complex problems into beautiful, intuitive applications.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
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
          </div>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20">
        <Link href="#about" aria-label="Scroll to about section">
          <ArrowDown className="h-8 w-8 text-muted-foreground animate-bounce" />
        </Link>
      </div>
    </section>
  );
}
