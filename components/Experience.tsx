import { Card, CardHeader, CardTitle } from "./ui/card";
import {
  Monitor,
  Server,
  Bot,
  Cloud,
} from "lucide-react";
import { useTranslations } from "next-intl";

export function Experience() {
  const t = useTranslations("about");
  const title = t("title");
  const content = t("content");
  const icons = [Monitor, Server, Bot, Cloud];
  const list = t
    .raw("list")
    .map((item: { title: string; description: string }, index: number) => {
      return {
        title: item.title,
        description: item.description,
        icon: icons[index],
      };
    });

  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl">{title} </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">{content}</p>
        </div>

        <div className="space-y-6">
          {list.map(
            (
              exp: { title: string; description: string; icon: string },
              index: number,
            ) => {
              const IconComponent = exp.icon;
              return (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                        <IconComponent/>
                          - {exp.title}
                        </CardTitle>
                        <p className="text-primary my-3">{exp.description}</p>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              );
            },
          )}
        </div>
      </div>
    </section>
  );
}
