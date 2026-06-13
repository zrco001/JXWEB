import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { db } from "@/lib/db";
import { getSettings } from "@/lib/settings";

export default async function FrontendLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, allLinks] = await Promise.all([
    getSettings(),
    db.externalLink.findMany({
      where: { active: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    }),
  ]);

  const headerLinks = allLinks.filter((l) => l.position === "header");
  const footerLinks = allLinks.filter((l) => l.position === "footer");

  return (
    <>
      <Header settings={settings} externalLinks={headerLinks} />
      <main className="min-h-screen">{children}</main>
      <Footer settings={settings} externalLinks={footerLinks} />
    </>
  );
}
