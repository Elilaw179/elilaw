'use client';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';

export default function AboutSection() {
  const profileImage = PlaceHolderImages.find((img) => img.id === 'elisha-profile');

  return (
    <section id="about" className="py-16 sm:py-32 bg-muted/30 overflow-hidden">
      <motion.div 
        className="container mx-auto px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          <motion.div 
            className="lg:col-span-1 flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            <Card className="rounded-full w-64 h-64 sm:w-80 sm:h-80 overflow-hidden shadow-2xl border-4 border-primary/50">
              {profileImage && (
                <Image
                  src={profileImage.imageUrl}
                  alt={profileImage.description}
                  width={320}
                  height={320}
                  className="object-cover w-full h-full"
                  data-ai-hint={profileImage.imageHint}
                />
              )}
            </Card>
          </motion.div>
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
              About Me
            </h2>
            <div className="mt-4 h-1 w-20 bg-accent"></div>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              I'm Elisha Lawrence Sunday, a passionate and results-driven Software Engineer. With a strong foundation in modern web technologies, I specialize in crafting elegant, efficient, and scalable digital experiences. My journey in software development is fueled by a relentless curiosity and a desire to solve complex problems with clean, maintainable code.
            </p>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              From architecting robust back-end systems to building intuitive and responsive user interfaces, I thrive on turning innovative ideas into reality. I'm a lifelong learner, constantly exploring new technologies and methodologies to stay at the forefront of the ever-evolving tech landscape. Let's build something amazing together.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
