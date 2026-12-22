import type { Metadata } from "next";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FloatingCallButton from "../components/FloatingCallButton";
import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  PHONE,
  ADDRESS_FULL,
  AREAS_SERVED,
  SERVICES,
  KEYWORDS,
} from "../lib/site";

// 검색엔진 소유 확인 코드 (구글 서치 콘솔·네이버 서치어드바이저·빙 웹마스터에서 발급받아 넣기)
const VERIFICATION = {
  google: "mRVnvWO8Xcd3kqIMrAKewKG9cLXwF4pLxrtry4JLTow",
  naver: "aea06e4553fb71b469929fc03de79450f7aa355e",
  bing: "",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: KEYWORDS,
  applicationName: SITE_NAME,
  verification: {
    ...(VERIFICATION.google && { google: VERIFICATION.google }),
    other: {
      ...(VERIFICATION.naver && { "naver-site-verification": VERIFICATION.naver }),
      ...(VERIFICATION.bing && { "msvalidate.01": VERIFICATION.bing }),
    },
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    images: ["/images/hero-main.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#business`,
  name: SITE_NAME,
  alternateName: ["우림측량", "횡성 우림측량", "Hoengseong Urim Survey"],
  description: SITE_DESCRIPTION,
  image: `${SITE_URL}/images/hero-main.jpg`,
  url: SITE_URL,
  telephone: PHONE,
  address: {
    "@type": "PostalAddress",
    streetAddress: "태기로 16, 3층 302호",
    addressLocality: "횡성군",
    addressRegion: "강원특별자치도",
    addressCountry: "KR",
  },
  hasMap: `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS_FULL)}`,
  areaServed: AREAS_SERVED.map((name) => ({ "@type": "AdministrativeArea", name })),
  knowsAbout: ["토지측량", "토지 인허가", ...SERVICES],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "토지측량·인허가 서비스",
    itemListElement: SERVICES.map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name, areaServed: "강원특별자치도 횡성군" },
    })),
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "13:00",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingCallButton />
      </body>
    </html>
  );
}
