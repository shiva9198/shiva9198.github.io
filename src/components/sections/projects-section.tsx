'use client';

import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github } from 'lucide-react';

interface PublicProject {
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  featured: boolean;
  caseStudy?: {
    role: string;
    flow: string[];
    decisions: string[];
  };
}

export function ProjectsSection() {
  return (
    <section id="projects" className="relative py-20 scroll-mt-20">
      <div className="container mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12 text-center">
          <h2 className="text-2xl text-foreground md:text-headline-lg">Selected Projects</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Realtime AI products, developer tools and evaluated retrieval systems. Explore the architecture and the engineering decisions behind the work.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-7xl items-start gap-6 md:grid-cols-2">
          {portfolioData.projects.map((project: PublicProject, index) => (
            <motion.div key={project.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: (index % 2) * 0.08 }} viewport={{ once: true }}>
              <Card className={`glass h-full ${project.featured ? 'border-primary/40' : 'border-border/50'}`}>
                <CardContent className="flex h-full flex-col p-6 sm:p-8">
                  <p className="eyebrow mb-4">{String(index + 1).padStart(2, '0')} / {project.featured ? 'SELECTED WORK' : 'PROJECT'}</p>
                  <h3 className="text-3xl font-medium text-foreground">{project.title}</h3>
                  <p className="mt-2 text-sm font-medium text-primary">{project.subtitle}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                  <div className="my-5 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
                    {project.technologies.map(tech => <Badge key={tech} variant="outline" className="text-xs">{tech}</Badge>)}
                  </div>

                  {project.caseStudy && (
                    <details className="mb-6 rounded-lg border border-border bg-background/50 p-4">
                      <summary className="cursor-pointer text-sm font-medium text-foreground">Architecture &amp; implementation</summary>
                      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{project.caseStudy.role}</p>
                      <ol aria-label={`${project.title} architecture overview`} className="my-4 grid gap-2 sm:grid-cols-2">
                        {project.caseStudy.flow.map((step, stepIndex) => (
                          <li key={step} className="flex items-start gap-2 rounded-md border border-primary/20 bg-primary/5 p-3 text-xs leading-relaxed">
                            <span className="font-mono text-primary">{stepIndex + 1}.</span><span>{step}</span>
                          </li>
                        ))}
                      </ol>
                      <ul className="list-disc space-y-3 pl-4 text-sm leading-relaxed text-muted-foreground">
                        {project.caseStudy.decisions.map(decision => <li key={decision}>{decision}</li>)}
                      </ul>
                    </details>
                  )}

                  <div className="mt-auto flex flex-wrap gap-3">
                    {project.githubUrl && <Button asChild size="sm" variant="outline"><a href={project.githubUrl} target="_blank" rel="noopener noreferrer"><Github className="mr-2 h-4 w-4" />View Code</a></Button>}
                    {project.liveUrl && <Button asChild size="sm"><a href={project.liveUrl} target="_blank" rel="noopener noreferrer"><ExternalLink className="mr-2 h-4 w-4" />Visit {project.title}</a></Button>}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
