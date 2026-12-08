import { JetBrains_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";
import PageTransition from "@/components/PageTransition";
import StairTransition from "@/components/StairTransition";

const JetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-jetbrainsMono",
});

export const metadata = {
  title: "Abdelouahed ID-BOUBRIK · Embedded Systems Engineer",
  description:
    "Embedded Systems Engineer focused on automotive software, ADAS, IoT and edge computer vision. Seeking a PFE 2027 internship.",
  icons: {
    icon: "/logo.png",
  },
};

// Apply the saved theme before paint to avoid a light/dark flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme')||'dark';document.body.classList.remove('light','dark');document.body.classList.add(t);}catch(e){document.body.classList.add('dark');}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className={`${JetBrainsMono.variable} dark antialiased leading-relaxed bg-surface-foreground text-surface`}
      >
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <Header />
        <StairTransition />
        <PageTransition>
          <main className="min-h-[70vh]">{children}</main>
          <Footer />
        </PageTransition>
      </body>
    </html>
  );
}
