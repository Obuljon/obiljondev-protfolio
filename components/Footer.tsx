import { useTranslations } from "next-intl";
import { socialProfiles } from "@/lib/social-profiles";


export default function Footer() {
  const t = useTranslations("home")
  const fname = t("person.fname");
  const lname = t("person.lname");
  const job = t("person.job");
  return (
    <footer className="bg-secondary/10 py-12 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h3 className="mb-4"></h3>
        <p className="text-muted-foreground mb-6">
         Full-Stack Developer | DevOps Enthusiast
        </p>
        <nav aria-label="Social profiles" className="mb-6 flex flex-wrap justify-center gap-5 text-sm">
          <a href={socialProfiles.instagram} target="_blank" rel="noopener noreferrer" aria-label="Obiljon Rakhimov on Instagram" className="underline-offset-4 hover:underline">Instagram</a>
          <a href={socialProfiles.telegram} target="_blank" rel="noopener noreferrer" aria-label="Obiljon Rakhimov on Telegram" className="underline-offset-4 hover:underline">Telegram</a>
          <a href={socialProfiles.hh} target="_blank" rel="noopener noreferrer" aria-label="Obiljon Rakhimov on hh.uz" className="underline-offset-4 hover:underline">hh.uz</a>
        </nav>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} - {`${fname} ${lname} ${job}`}
        </p>
      </div>
    </footer>
  );
}
