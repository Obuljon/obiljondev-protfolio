import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useTranslations } from "next-intl";
import Github from "./icons/Github";
import Link from "next/link";
import Linkedin from "./icons/Linkedin";

export function Contact() {
  const t = useTranslations("contact");

  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl">{t("title")}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("description")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <Mail className="h-5 w-5 text-primary" />
                  <div>
                    <h4>Email</h4>
                    <p className="text-muted-foreground">{t("email")}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <Send className="h-5 w-5 text-primary" />
                  <div>
                    <Link href={t("telegram")}  target="_blank" rel="noopener noreferrer">
                      <h4>Telegram</h4>
                    </Link>
                    <p className="text-muted-foreground">{t("telegram")}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <Github className="w-6 h-6" />
                  <div>
                    {" "}
                    <Link href={t("github")}  target="_blank" rel="noopener noreferrer">
                      <h4>Github</h4>
                    </Link>
                    <p className="text-muted-foreground">{t("github")}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <Phone className="h-5 w-5 text-primary" />
                  <div>
                    <h4>Phone</h4>
                    <p className="text-muted-foreground">{t("phone")}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <Linkedin className="w-6 h-6" />
                  <div>
                    <Link href={t("linkedin")}  target="_blank" rel="noopener noreferrer">
                      <h4>Linkedin</h4>
                    </Link>
                    <p className="text-muted-foreground">{t("linkedin")}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* <Card>
            <CardHeader>
              <CardTitle>Send a Message</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input placeholder="Your Name" />
                <Input placeholder="Your Email" />
              </div>
              <Input placeholder="Subject" />
              <Textarea placeholder="Your Message" rows={5} />
              <Button className="w-full gap-2">
                <Send className="h-4 w-4" />
                Send Message
              </Button>
            </CardContent>
          </Card> */}
        </div>
      </div>
    </section>
  );
}
