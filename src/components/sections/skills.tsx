'use client';

import { skillCategories } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

function SkillBar({ skill }: { skill: { name: string; level: number } }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      // Animate from 0 to skill.level
      setValue(skill.level);
    }
  }, [isInView, skill.level]);

  return (
    <div ref={ref}>
      <div className="flex justify-between items-center mb-1">
        <h3 className="text-sm font-medium text-foreground">{skill.name}</h3>
        <span className="text-sm text-muted-foreground">{skill.level}%</span>
      </div>
      <Progress value={value} className="h-2 [&>div]:bg-accent" />
    </div>
  );
}

export default function SkillsSection() {
  return (
    <section id="skills" className="py-16 sm:py-32 bg-muted/30 overflow-hidden">
      <motion.div 
        className="container mx-auto px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="mx-auto max-w-2xl lg:max-w-4xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            Skills & Expertise
          </h2>
          <div className="mt-4 mx-auto h-1 w-20 bg-accent"></div>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            A snapshot of the technologies and tools I work with to bring ideas to life.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <Card
                className="h-full transition-shadow duration-300 hover:shadow-xl animated-border-card"
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 font-headline">
                    <category.icon className="h-6 w-6 text-primary" />
                    {category.category}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {category.skills.map(skill => (
                    <SkillBar key={skill.name} skill={skill} />
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
