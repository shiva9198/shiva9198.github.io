'use client';

import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, ExternalLink, Zap } from 'lucide-react';

export function CurrentWorkSection() {
  const { currentWork } = portfolioData;

  return (
    <section id="current-work" className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl md:text-headline-lg mb-4 text-foreground">Current Focus</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Current product work and focused AI architecture consultations.
          </p>
          <div className="flex items-center justify-center mt-4 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4 mr-2" />
            Portfolio updated: {new Date(`${currentWork.lastUpdated}T00:00:00`).toLocaleDateString()}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {currentWork.focus.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="glass border-border/50 h-full">
                <CardHeader>
                  <div className="flex items-center justify-between gap-3">
                    <Zap className="w-5 h-5 text-primary" />
                    <Badge variant="outline">{item.status}</Badge>
                  </div>
                  <CardTitle className="text-gradient-alt">{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {item.tech.map((technology) => (
                      <Badge key={technology} variant="secondary">{technology}</Badge>
                    ))}
                  </div>
                  {item.url && (
                    <Button asChild size="sm" variant="outline" className="mt-5">
                      <a href={item.url} target="_blank" rel="noopener noreferrer">
                        {item.title === 'Selected freelance work' ? 'Book an AI/RAG Review' : 'Visit PlaceMe'}
                        <ExternalLink className="w-3 h-3 ml-2" />
                      </a>
                    </Button>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>


      </div>
    </section>
  );
}
