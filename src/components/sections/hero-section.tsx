'use client';

import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { Button } from '@/components/ui/button';

const selectedWork = [
  { number: '01', name: 'PlaceMe', category: 'Independent project', description: 'Realtime group discussions and AI feedback for placement practice.', href: 'https://gdarena.placeme.study', external: true },
  { number: '02', name: 'DevPulse', category: 'Developer tools', description: 'Following Claude Code and Codex sessions from an Android dashboard.', href: '#projects', external: false },
];

export function HeroSection() {
  const { personal } = portfolioData;
  return (
    <section className="editorial-hero relative">
      <div className="container mx-auto px-6">
        <div className="hero-grid">
          <div>
            <p className="eyebrow mb-6">SOFTWARE ENGINEER / HYDERABAD, INDIA</p>
            <h1 className="hero-headline">Shiva Santosh<br /><span className="text-primary">Reddy Aenugu.</span></h1>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-foreground sm:text-xl">
              I build software around the way people work.<br className="hidden sm:block" /> Lately, that means AI agents, voice systems and the products around them.
            </p>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
              Full-time Forward Deployed Engineer at BuildWithRV. Outside work, I am building PlaceMe and tools that make coding-agent workflows easier to follow.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg"><a href="#projects">Selected work<ArrowDown className="ml-3 h-4 w-4" /></a></Button>
              <Button asChild variant="outline" size="lg"><a href={personal.resumeUrl} download="Shiva_Santosh_Reddy_Aenugu.pdf"><Download className="mr-2 h-4 w-4" />Résumé</a></Button>
            </div>
            <a href={personal.fiverr} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
              AI &amp; RAG consultations on Fiverr<ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <aside className="hero-work" aria-label="Selected current work">
            <div className="work-index-heading"><span className="eyebrow">A SMALL SELECTION</span><span className="text-xs text-muted-foreground">2026</span></div>
            <h2 className="mt-6 text-3xl font-medium sm:text-4xl">What I’m working on.</h2>
            <div className="mt-8">
              {selectedWork.map(work => <a key={work.number} href={work.href} target={work.external ? '_blank' : undefined} rel={work.external ? 'noopener noreferrer' : undefined} className="work-index-link group">
                <span className="work-index-number">{work.number}</span>
                <div className="min-w-0"><span className="text-xs text-muted-foreground">{work.category}</span><h3 className="mt-1 text-2xl font-medium">{work.name}</h3><p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">{work.description}</p></div>
                <ArrowUpRight className="mt-1 h-4 w-4 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>)}
            </div>
            <p className="mt-7 flex items-center gap-2 text-xs text-muted-foreground"><span className="h-1.5 w-1.5 rounded-full bg-primary" />Available for a small number of freelance projects.</p>
          </aside>
        </div>
        <div className="hero-proof" aria-label="Selected engineering results">
          <div><strong>~1 day → ~1 hour</strong><span>Order fulfillment · BuildWithRV</span></div>
          <div><strong>70% faster retrieval</strong><span>Semantic search · Ekthaa</span></div>
          <div><strong>160+ merged PRs</strong><span>Independent project · PlaceMe</span></div>
        </div>
      </div>
    </section>
  );
}
