import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import {
  Code,
  Settings,
  Globe,
  Database,
  TestTube,
  Cloud,
  Package,
} from "lucide-react";
import { useTranslations } from "next-intl";

const categoryIcons: Record<string, React.ElementType> = {
  "Programming Languages": Code,
  "DevOps & Tools": Settings,
  "Libraries & Frameworks": Package,
  Databases: Database,
  Testing: TestTube,
  Cloud: Cloud,
  Other: Globe,
};

export function iconPick(title: string): React.ElementType {
  return categoryIcons[title] ?? Globe;
}

export function Skills() {
  const t = useTranslations("skills");
  const skillCategories = t.raw("list");

  return (
    <section className="py-20 px-4 bg-secondary/5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl">{t("title")}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("ftext")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map(
            (category: { title: string; list: string[] }, index: number) => {
              const IconComponent = iconPick(category.title);
              return (
                <Card key={index} className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <IconComponent className="h-5 w-5 text-primary" />
                      {category.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {category.list.map(
                        (skill: string, skillIndex: number) => (
                          <Badge key={skillIndex} variant="secondary">
                            {skill}
                          </Badge>
                        ),
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            },
          )}
        </div>
      </div>
    </section>
  );
}
