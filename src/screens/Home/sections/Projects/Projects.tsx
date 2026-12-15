import { Link } from '@tanstack/react-router';
import { ExternalLink } from 'lucide-react';
import { Badge } from '~/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '~/components/ui/card';
import { sections } from '~/constants';

import { projects } from './projectsData';

export function ProjectsSection() {
  return (
    <section id={sections.projects} className="px-2 py-10">
      <div className="mb-12 text-center">
        <Link to={`#${sections.projects}` as string} data-slot="button">
          <h2 className="mb-4 text-3xl font-bold text-cyan-400">Projects</h2>
        </Link>
        <p className="mx-auto max-w-2xl text-muted-foreground">
          Side projects and open source contributions I&apos;m proud of
        </p>
      </div>
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <Card
            key={project.name}
            variant="feature"
            className="flex flex-col border-cyan-400 border-l-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.2)] transition-shadow hover:shadow-[0_0_16px_rgba(34,211,238,0.35)]"
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="mb-1 text-xl text-cyan-400">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2"
                    >
                      {project.name}
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </CardTitle>
                  <CardDescription className="text-sm font-bold">
                    {project.role}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-between gap-4 pt-2">
              <p className="text-sm text-muted-foreground">
                {project.description}
              </p>
              <ul
                aria-label={`${project.name} tags`}
                className="flex list-none flex-wrap gap-2 p-0"
              >
                {project.tags.map((tag) => (
                  <li key={tag}>
                    <Badge
                      variant="secondary"
                      className="bg-cyan-400/90 text-xs text-black"
                    >
                      {tag}
                    </Badge>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
