import type { Metadata } from "next";
import localFont from "next/font/local";
import { Email } from "@/components/Email";
import { Header } from "@/components/Header";
import { Rise } from "@/components/Rise";
import { Sky } from "@/components/Sky";
import { site } from "@/data/site";
import "./globals.css";

const ysabeau = localFont({ src: "../fonts/ysabeau.woff2", weight: "200 800", variable: "--nf" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, ${site.role}`, template: `%s, ${site.name}` },
  description: site.description,
  openGraph: { title: `${site.name}, ${site.role}`, description: site.description, type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={ysabeau.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add("js")` }} />
      </head>
      <body>
        <Sky />
        <Header />
        {children}
        <footer id="contact" className="contact" data-weather="shore">
          <h2 className="title" data-enter><Rise text="You have landed in Douala" /></h2>
          <div>
            <Email />
            <p>Open to international roles in DevOps, platform and cloud security. Native French, fluent written English.</p>
            <ul>
              <li><a href={site.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
              <li><a href={site.links.github} target="_blank" rel="noreferrer">GitHub</a></li>
              <li><a href={site.links.x} target="_blank" rel="noreferrer">X</a></li>
              <li><a href={site.links.cv} download>Resume</a></li>
            </ul>
          </div>
        </footer>
      </body>
    </html>
  );
}
