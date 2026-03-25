import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ExternalLink } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useTranslations } from "next-intl";

export function Projects() {
  const t = useTranslations("work");
  const projects = t.raw("list");

  return (
    <section className="py-20 px-4 bg-secondary/5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl">
            {useTranslations("navbor").raw("list")[2].name}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("title")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map(
            (project: {
              id: number;
              name: string;
              image: string;
              description: string;
              short: string;
              tech: string[];
              github?: string;
              github_backend?: string;
              github_frontend?: string;
            }) => (
              <Card key={project.id} className="overflow-hidden">
                <div className="aspect-video overflow-hidden">
                  <ImageWithFallback
                    src={`${project.image.includes("http") ? project.image : "/" + project.image}`}
                    alt={project.name}
                    className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
                  />
                </div>
                <CardHeader>
                  <CardTitle>{project.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {" "}
                  <p className="text-muted-foreground">{project.short}</p>
                  {/* <p className="text-muted-foreground">{project.description}</p> */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech: string, techIndex: number) => (
                      <Badge key={techIndex} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2 pt-2">
                    {project.github && (
                      <Button variant="outline" size="sm" className="gap-2">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          github
                        </a>
                      </Button>
                    )}

                    {project.github_frontend && (
                      <Button variant="outline" size="sm" className="gap-2">
                        <a
                          href={project.github_frontend}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          github frontend
                        </a>
                      </Button>
                    )}

                    {project. github_backend && (
                      <Button variant="outline" size="sm" className="gap-2">
                        <a
                          href={project. github_backend}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          github backend
                        </a>
                      </Button>
                    )}
                    {/* <Button size="sm" className="gap-2">
                      <ExternalLink className="h-4 w-4" />
                      Demo
                    </Button> */}
                  </div>
                </CardContent>
              </Card>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
