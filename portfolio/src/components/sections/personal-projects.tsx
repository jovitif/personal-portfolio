
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "../language/language-provider";
import {
  ExternalLink,
  Github,
  ArrowUpRight,
  Code2,
  Layers3,
} from "lucide-react";

type PersonalProject = {
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  highlights: string[];
  url?: string;
  linkType?: "demo" | "github";
};

export function PersonalProjects() {
  const { t } = useLanguage();

  const projects: PersonalProject[] = [
    {
      title: "octofocusTitle",
      category: "octofocusCategory",
      description: "octofocusDesc",
      image: "/octofocus.png",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Supabase",
        "PostgreSQL",
        "SaaS",
        "AI Integration",
      ],
      highlights: [
        "octofocusHighlight1",
        "octofocusHighlight2",
        "octofocusHighlight3",
        "octofocusHighlight4",
      ],
      url: "https://octofocusai.vercel.app/",
      linkType: "demo",
    },
    {
      title: "tinaTitle",
      category: "tinaCategory",
      description: "tinaDesc",
      image: "/tinaai.png",
      technologies: [
        "Python",
        "Meta Graph API",
        "Data Collection",
        "Data Analytics",
        "AI Agents",
        "LLM Integration",
        "Automation",
      ],
      highlights: [
        "tinaHighlight1",
        "tinaHighlight2",
        "tinaHighlight3",
        "tinaHighlight4",
      ],
      url: "https://github.com/jovitif/tina-ai",
      linkType: "github",
    },
    {
      title: "industrialvisionaiTitle",
      category: "industrialvisionaiCategory",
      description: "industrialvisionaiDesc",
      image: "/industrialvisionai.png",
      technologies: [
        "Python",
        "PyTorch",
        "Computer Vision",
        "Deep Learning",
        "Anomaly Detection",
        "FastAPI",
        "timm",
      ],
      highlights: [
        "industrialHighlight1",
        "industrialHighlight2",
        "industrialHighlight3",
        "industrialHighlight4",
      ],
      url: "https://github.com/jovitif/industrial-vision-ai",
      linkType: "github",
    },
    {
      title: "voxlyaiTitle",
      category: "voxlyCategory",
      description: "voxlyaiDesc",
      image: "/voxly.png",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Supabase",
        "Generative AI",
        "Language Learning",
        "Conversational AI",
      ],
      highlights: [
        "voxlyHighlight1",
        "voxlyHighlight2",
        "voxlyHighlight3",
        "voxlyHighlight4",
      ],
      url: "https://voxly-ai-jovitifs-projects.vercel.app/",
      linkType: "demo",
    },
    {
      title: "prefeituraEtlTitle",
      category: "prefeituraEtlCategory",
      description: "prefeituraEtlDesc",
      image: "/prefeituraetl.png",
      technologies: [
        "Python",
        "Django",
        "React",
        "ETL",
        "Data Integration",
        "Data Transformation",
        "AI Integration",
      ],
      highlights: [
        "prefeituraHighlight1",
        "prefeituraHighlight2",
        "prefeituraHighlight3",
        "prefeituraHighlight4",
      ],
    },
  ];

  return (
    <section id="personal-projects" className="py-20">
      <div className="container">
          <div className="flex items-center gap-4 mb-4">
    <span className="w-7 h-[2px] bg-primary" />
    <span className="flex-1 h-px bg-border" />
  </div>
        <div className="mb-10 max-w-3xl">
          
          <h2 className="text-3xl font-bold tracking-tight mb-3">
            {t("personalProjects")}<span className="text-primary">.</span>
          </h2>

          <p className="text-muted-foreground leading-relaxed">
            {t("personalProjectsDescription")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card
              key={project.title}
              className="group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <CardHeader className="space-y-4">
                <div className="flex items-center gap-3">
                  <img
                    src={project.image}
                    alt={t(project.title)}
                    loading="lazy"
                    className="h-12 w-12 rounded-xl object-cover border"
                  />

                  <div className="min-w-0">
                    <CardTitle className="text-lg">
                      {t(project.title)}
                    </CardTitle>

                    <p className="text-xs text-muted-foreground mt-1">
                      {t(project.category)}
                    </p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col gap-5">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t(project.description)}
                </p>

                {/* Technical highlights */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Layers3 className="h-4 w-4 text-primary" />
                    <h3 className="text-sm font-semibold">
                      {t("technicalHighlights")}
                    </h3>
                  </div>

                  <ul className="space-y-2">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{t(highlight)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technology tags */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Code2 className="h-4 w-4 text-primary" />
                    <h3 className="text-sm font-semibold">
                      {t("technologies")}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((technology) => (
                      <Badge
                        key={technology}
                        variant="secondary"
                        className="text-[11px] font-medium"
                      >
                        {technology}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Project link */}
{project.url && (
  <div className="mt-auto pt-2">
    <Button asChild className="w-full gap-2">
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${t(
          project.linkType === "demo"
            ? "liveDemo"
            : "sourceCode"
        )}: ${t(project.title)}`}
      >
        {project.linkType === "demo" ? (
          <ExternalLink className="h-4 w-4" />
        ) : (
          <Github className="h-4 w-4" />
        )}

        {t(
          project.linkType === "demo"
            ? "liveDemo"
            : "sourceCode"
        )}

        <ArrowUpRight className="ml-auto h-4 w-4" />
      </a>
    </Button>
  </div>
)}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
