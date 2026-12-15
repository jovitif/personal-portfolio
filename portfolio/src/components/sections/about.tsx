import { useLanguage } from "../language/language-provider";

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-24 bg-muted/10">
      <div className="container">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Texto */}
          <div>
  <div className="flex items-center gap-4 mb-4">
    <span className="w-7 h-[2px] bg-primary" />
    <span className="flex-1 h-px bg-border" />
  </div>

            <h2 className="text-4xl font-bold mt-2 mb-8">
              {t("aboutMe")}<span className="text-primary">.</span>
            </h2>

            <div className="space-y-6 text-lg leading-8 text-muted-foreground">
              <p>{t("aboutText")}</p>
            </div>
          </div>

          {/* Foto */}
          <div className="flex justify-center md:justify-end">
            <img
              src="/photo02.png"
              alt="João Sales"
              className="w-full max-w-md aspect-[5/5] object-cover rounded-2xl shadow-xl"
            />
          </div>

        </div>
      </div>
    </section>
  );
}