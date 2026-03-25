import { useTranslations } from "next-intl";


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
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} - {`${fname} ${job}`}
        </p>
      </div>
    </footer>
  );
}
