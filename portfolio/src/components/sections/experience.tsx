
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "../language/language-provider";
import { Button } from "../ui/button";
import { ExternalLink, Github } from "lucide-react";

type ExperienceItem = {
  title: string;
  company: string;
  period: string;
  description: string;
  logo: string;
  certificateUrl?: string;
  repoUrl?: string;
};

export function Experience() {
  const { t } = useLanguage();

const experiences: ExperienceItem[] = [
  {
    title: "dataEngineer",
    company: "dunnas",
    period: "dunnasDataPeriod",
    description: "dunnasDataDesc",
    logo: "/dunnas_logo.jpg",
  },
  {
    title: "softwareDeveloper",
    company: "dunnas",
    period: "dunnasSoftwarePeriod",
    description: "dunnasSoftwareDesc",
    logo: "/dunnas_logo.jpg",
  },
  {
    title: "fullStackIntern",
    company: "prefeitura",
    period: "prefeituraPeriod",
    description: "prefeituraDesc",
    logo: "/prefeituramossoro_logo.jpg",
  },
  {
    title: "researchScholarship",
    company: "higiaWay",
    period: "higiaWayPeriod",
    description: "higiaWayDesc",
    logo: "/ufersa_logo.jpg",
  },
  {
    title: "cloudDevelopmentIntern",
    company: "compassUol",
    period: "compassPeriod",
    description: "compassUolDesc",
    logo: "/compass_logo.jpg",
  },
  {
    title: "volunteerInstructor",
    company: "universityCourses",
    period: "volunteerPeriod",
    description: "volunteerInstructorDesc",
    logo: "/ufersa_logo.jpg",
    repoUrl: "https://github.com/jovitif/cs-fundamentals",
    certificateUrl: "/certificates/voluntario.pdf",
  },
];

  return (
    <section id="experience" className="py-20 bg-muted/10">
      <div className="container">
        <div className="mb-10">
                      <div className="flex items-center gap-4 mb-4">
    <span className="w-7 h-[2px] bg-primary" />
    <span className="flex-1 h-px bg-border" />
  </div>
          <h2 className="text-3xl font-bold mb-3">
            {t("experience")}<span className="text-primary">.</span>
          </h2>

          <p className="text-muted-foreground max-w-3xl">
            {t("experienceDescription")}
          </p>
        </div>

  <div className="space-y-6">
  {experiences.map((exp, index) => {
    const responsibilities = t(exp.description)
      .split("\n")
      .filter((line) => line.trim().length > 0);

    const logoOnLeft = index % 2 === 0;

    return (
      <Card
        key={`${exp.title}-${index}`}
        className="border-border/70 overflow-hidden"
      >
        <div
          className={`flex flex-col sm:flex-row ${
            !logoOnLeft ? "sm:flex-row-reverse" : ""
          }`}
        >
          {/* Logo */}
<div className="flex items-center justify-center p-6 sm:w-40 md:w-48 shrink-0 bg-muted/10 rounded-xl">           {/* Logo */}
<div className="flex items-center justify-center p-6 sm:w-40 md:w-48 shrink-0 bg-muted/10 rounded-2xl overflow-hidden">
  <img
    src={exp.logo}
    alt={`${t(exp.company)} logo`}
    className="w-24 h-24 sm:w-28 sm:h-28 object-contain rounded-xl"
    loading="lazy"
  />
</div>
          </div>

          {/* Conteúdo */}
          <div className="flex-1 min-w-0">
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <div>
                  <CardTitle className="text-xl">
                    {t(exp.title)}
                  </CardTitle>

                  <p className="font-semibold mt-2">
                    {t(exp.company)}
                  </p>
                </div>

                <span className="text-sm text-muted-foreground sm:text-right">
                  {t(exp.period)}
                </span>
              </div>
            </CardHeader>

            <CardContent>
              <ul className="space-y-2 list-disc list-outside ml-5 text-muted-foreground leading-relaxed">
                {responsibilities.map((item, i) => (
                  <li key={i}>
                    {item.replace(/^-\s*/, "")}
                  </li>
                ))}
              </ul>

              {(exp.certificateUrl || exp.repoUrl) && (
                <div className="mt-5 flex flex-wrap gap-3">
                  {exp.certificateUrl && (
                    <Button asChild variant="outline" size="sm">
                      <a
                        href={exp.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        {t("viewCertificate")}
                      </a>
                    </Button>
                  )}

                  {exp.repoUrl && (
                    <Button asChild variant="outline" size="sm">
                      <a
                        href={exp.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="mr-2 h-4 w-4" />
                        {t("viewRepository")}
                      </a>
                    </Button>
                  )}
                </div>
              )}
            </CardContent>
          </div>
        </div>
      </Card>
    );
  })}
</div>
      </div>
    </section>
  );
}
