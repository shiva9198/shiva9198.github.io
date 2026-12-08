'use client';

import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import { Card, CardContent } from '@/components/ui/card';
import { Award, BrainCircuit, Calendar, Code2, Database, RefreshCw } from 'lucide-react';

const certificateIcons = {
  brain: BrainCircuit,
  code: Code2,
  database: Database,
  refresh: RefreshCw,
};

export function CertificatesSection() {
  const { certificates } = portfolioData;

  return (
    <section id="certificates" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl md:text-headline-lg mb-4 text-foreground">
            Certifications
          </h2>
          <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
            Selected coursework and certifications, including Model Context Protocol.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {certificates.map((cert, index) => {
            const CertificateIcon = certificateIcons[cert.icon as keyof typeof certificateIcons] ?? Award;

            return (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.2 }
                }}
              >
              <Card className="glass border-0 h-full">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center mb-3">
                        <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mr-4">
                          <CertificateIcon className="w-6 h-6 text-primary" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gradient-alt mb-1">
                            {cert.name}
                          </h3>
                          <p className="text-primary font-medium">
                            {cert.issuer}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center text-muted-foreground mb-4">
                        <Calendar className="w-4 h-4 mr-2" />
                        Issued in {cert.date}
                      </div>
                    </div>
                  </div>

                  <div className="h-1 rounded-full bg-primary/20">
                    <div className="h-full w-full rounded-full bg-primary/60" />
                  </div>
                </CardContent>
              </Card>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
