'use client';

import { useState, useMemo } from 'react';
import { projects } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ExternalLink, Github } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const getProjectImage = (id: string) => {
  return PlaceHolderImages.find((img) => img.id === id);
};

export default function ProjectsSection() {
  const [selectedTech, setSelectedTech] = useState('All');

  const technologies = useMemo(() => {
    const allTechs = projects.flatMap(p => p.technologies);
    return ['All', ...Array.from(new Set(allTechs))];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedTech === 'All') {
      return projects;
    }
    return projects.filter(p => p.technologies.includes(selectedTech));
  }, [selectedTech]);

  return (
    <section id="projects" className="py-24 sm:py-32 overflow-hidden">
      <motion.div 
        className="container mx-auto px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="mx-auto max-w-2xl lg:max-w-4xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            My Projects
          </h2>
          <div className="mt-4 mx-auto h-1 w-20 bg-accent"></div>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Here's a selection of projects I've worked on, showcasing my skills and passion for building great software.
          </p>
        </div>

        <div className="mt-16 flex justify-center flex-wrap gap-2">
          {technologies.map(tech => (
            <Button
              key={tech}
              variant={selectedTech === tech ? 'default' : 'outline'}
              onClick={() => setSelectedTech(tech)}
              className={selectedTech === tech ? 'bg-primary' : ''}
            >
              {tech}
            </Button>
          ))}
        </div>

        <motion.div 
          className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-2"
          layout
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => {
              const projectImage = getProjectImage(project.id);
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                  whileHover={{ y: -5 }}
                  className="h-full"
                >
                  <Card className="h-full flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-2xl hover:border-primary/50 group">
                    <CardHeader>
                      <div className="aspect-video relative overflow-hidden rounded-lg">
                        {projectImage && (
                          <Image
                            src={projectImage.imageUrl}
                            alt={project.title}
                            fill
                            className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                            data-ai-hint={projectImage.imageHint}
                          />
                        )}
                      </div>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <CardTitle className="font-headline text-xl">{project.title}</CardTitle>
                      <p className="mt-2 text-muted-foreground">{project.description}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.technologies.map(tech => (
                          <Badge key={tech} variant="secondary">{tech}</Badge>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-end gap-2">
                      {project.sourceUrl && (
                        <Button variant="outline" asChild>
                          <Link href={project.sourceUrl} target="_blank">
                            <Github className="mr-2 h-4 w-4" /> Source
                          </Link>
                        </Button>
                      )}
                      {project.liveUrl && (
                        <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                          <Link href={project.liveUrl} target="_blank">
                            <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                          </Link>
                        </Button>
                      )}
                    </CardFooter>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </section>
  );
}
