import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { base } from "./seo";
import { Header } from "./ui/header";
import "./globals.css";
import "./projects.css";
export const metadata: Metadata = { metadataBase: base };
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={GeistSans.variable + " " + GeistMono.variable}
    >
      <body className="antialiased" suppressHydrationWarning>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(location.pathname==='/'&&!location.hash&&!localStorage.getItem('visited')&&matchMedia('(prefers-reduced-motion:no-preference)').matches){document.body.classList.add('intro');localStorage.setItem('visited','1');setTimeout(()=>document.body.classList.remove('intro'),2100)}}catch{}`,
          }}
        />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
      </body>
    </html>
  );
}
