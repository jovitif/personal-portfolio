
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "../language/language-provider";
import { ExternalLink, Award } from "lucide-react";

export function Certifications() {
  const { t } = useLanguage();

  const certifications = [
    {
      name: "awsCloudPractitioner",
      issuer: "Amazon Web Services (AWS)",
      date: "Jun 2024 – Jun 2027",
      image: "/certificates/AWSCertifiedCloudPractitioner.png",
      url: "https://cp.certmetrics.com/amazon/en/public/verify/credential",
      status: "Active",
    },
    {
      name: "aiAssisted",
      issuer: "Compass UOL",
      date: "May 2024 – May 2025",
      image: "/certificates/AI-AssistedCertifiedProfessional.jpg",
      url: "/certificates/AI-AssistedCertifiedProfessional.jpg",
      status: "Expired",
    },
    {
      name: "genAiCertification",
      issuer: "Compass UOL",
      date: "May 2024 – May 2025",
      image: "/certificates/GenAITechnicalCertification.jpg",
      url: "/certificates/GenAITechnicalCertification.jpg",
      status: "Expired",
    },
  ];

  return (
    <section id="certifications" className="py-20">
      <div className="container">
          <div className="flex items-center gap-4 mb-4">
    <span className="w-7 h-[2px] bg-primary" />
    <span className="flex-1 h-px bg-border" />
  </div>
        <h2 className="text-3xl font-bold mb-8">
          {t("certifications")}<span className="text-primary">.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert) => (
            <Card key={cert.name} className="overflow-hidden">
              <div className="aspect-[16/10] bg-muted flex items-center justify-center p-3">
                <img
                  src={cert.image}
                  alt={t(cert.name)}
                  className="w-full h-full object-contain"
                />
              </div>

              <CardHeader>
                <CardTitle className="text-lg">
                  {t(cert.name)}
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  {cert.issuer}
                </p>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  {cert.date}
                </p>

                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${
                      cert.status === "Active"
                        ? "bg-green-500/10 text-green-500"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {cert.status}
                  </span>

                  <Button variant="outline" size="sm" asChild>
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Award className="mr-2 h-4 w-4" />
                      View Certificate
                      <ExternalLink className="ml-2 h-3 w-3" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
