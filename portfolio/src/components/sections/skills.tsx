
import { useLanguage } from "../language/language-provider";

import {
  FaPython,
  FaJava,
  FaAws,
  FaDatabase,
  FaExchangeAlt,
  FaServer,
  FaCloud,
  FaCode,
} from "react-icons/fa";

import {
  SiPostgresql,
  SiRubyonrails,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiGit,
  SiSpringboot,
  SiApachespark,
  SiApacheairflow,
  SiDocker,
} from "react-icons/si";

export function Skills() {
  const { t } = useLanguage();

  const categories = [
      {
      id: "backend",
      name: t("backendEngineering"),
      items: [
        { name: "Java", icon: FaJava },
        { name: "Spring Boot", icon: SiSpringboot },
        { name: "Python", icon: FaPython },
        { name: "Ruby on Rails", icon: SiRubyonrails },
        { name: "Node.js", icon: FaServer },
        { name: "REST APIs", icon: FaCode },
        { name: "SQL", icon: FaDatabase },
        { name: "Stored Procedures", icon: FaDatabase },
        { name: "System Integration", icon: FaExchangeAlt },
      ],
    },
    {
      id: "frontend",
      name: t("frontendDevelopment"),
      items: [
        { name: "React", icon: SiReact },
        { name: "Next.js", icon: SiNextdotjs },
        { name: "JavaScript", icon: FaCode },
        { name: "TypeScript", icon: SiTypescript },
        { name: "Tailwind CSS", icon: SiTailwindcss },
      ],
    },
    {
      id: "data",
      name: t("dataEngineering"),
      items: [
        { name: "ETL", icon: FaExchangeAlt },
        { name: "SQL Server", icon: FaDatabase },
        { name: "PostgreSQL", icon: SiPostgresql },
        { name: "SAP Data Services", icon: FaServer },
        { name: "SAP BW", icon: FaDatabase },
        { name: "Apache Spark", icon: SiApachespark },
        { name: "Apache Airflow", icon: SiApacheairflow },
        { name: "Microsoft Fabric", icon: FaCloud },
        { name: "dbt", icon: FaDatabase },
      ],
    },
    {
      id: "cloud",
      name: t("cloudDevOps"),
      items: [
        { name: "AWS", icon: FaAws },
        { name: "AWS Lambda", icon: FaCloud },
        { name: "Amazon S3", icon: FaCloud },
        { name: "AWS Step Functions", icon: FaExchangeAlt },
        { name: "Azure DevOps", icon: FaCode },
        { name: "Docker", icon: SiDocker },
        { name: "Git", icon: SiGit },
      ],
    },
    {
      id: "ai",
      name: t("aiEngineering"),
      items: [
        { name: "Generative AI", icon: FaCloud },
        { name: "LLM Integration", icon: FaCode },
        { name: "AI-powered Applications", icon: FaCode },
        { name: "Chatbot Development", icon: FaServer },
        { name: "Workflow Automation", icon: FaExchangeAlt },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container">

        {/* Section Header */}
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-4">
            <span className="w-7 h-[2px] bg-primary" />
            <span className="flex-1 h-px bg-border" />
          </div>

          <h2 className="text-4xl font-bold tracking-tight">
            {t("skills")}
            <span className="text-primary">.</span>
          </h2>

          <p className="text-muted-foreground max-w-3xl mt-4">
            {t("skillsDescription")}
          </p>
        </div>

        {/* Skills Categories */}
        <div className="border-t border-border">
          {categories.map((category) => (
            <div
              key={category.id}
              className="
                grid grid-cols-1 md:grid-cols-[200px_minmax(0,1fr)]
                gap-5 md:gap-6
                py-7
                border-b border-border
              "
            >
              {/* Category Name */}
              <div className="flex items-center gap-3">
                <span className="w-4 h-[2px] bg-primary shrink-0" />

                <h3 className="
                  text-xs
                  font-bold
                  uppercase
                  tracking-[0.18em]
                  text-muted-foreground
                ">
                  {category.name}
                </h3>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap items-center gap-2">
                {category.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="
                      flex items-center gap-2
                      px-2.5 py-1.5
                      rounded-lg
                      text-muted-foreground
                      hover:text-foreground
                      hover:bg-primary/10
                      transition-all duration-200
                      cursor-default
                    "
                  >
                    <skill.icon className="w-[18px] h-[18px] shrink-0" />

                    <span className="text-sm font-medium whitespace-nowrap">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
