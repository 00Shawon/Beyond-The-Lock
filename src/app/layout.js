import {
  Newsreader,
  Noto_Serif_Bengali,
  Plus_Jakarta_Sans,
  Hind_Siliguri,
  IBM_Plex_Mono,
} from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ["bengali"],
  weight: ["400", "600", "700"],
  variable: "--font-serif-bn",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-bn",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "Beyond the Lock — Facebook Privacy Storytelling (Khulna University, N = 146)",
  description:
    "A digital story about self-reported Facebook privacy practices and perceptions among 146 students at Khulna University, Bangladesh (November 2022).",
  openGraph: {
    title: "Beyond the Lock",
    description:
      "If you lock your Facebook profile, are you actually safe? An interactive research story from 146 university students in Khulna, Bangladesh.",
    type: "article",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${notoSerifBengali.variable} ${plusJakartaSans.variable} ${hindSiliguri.variable} ${ibmPlexMono.variable}`}
    >
      <body className="archival-paper overflow-x-hidden antialiased">
        {children}
      </body>
    </html>
  );
}
