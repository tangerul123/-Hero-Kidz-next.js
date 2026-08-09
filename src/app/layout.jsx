import { Geist, Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/layouts/NavBar";
import Footer from "@/components/layouts/Footer";
import localFont from 'next/font/local'
import NextAuthProvider from "@/provider/NextAuthProvider";

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],

})
 export const fontBangla = localFont({
  src: '../../public/fonts/mayaboti-normal.ttf',
})

export const metadata = {
  metadataBase: new URL("https://hero-kidz-opal.vercel.app/"),

  title: {
    default: "Hero Kidz | Kids Toys & Educational Products",
    template: "%s | Hero Kidz",
  },

  description:
    "Discover premium kids toys, educational learning boards, costumes, STEM toys, wooden toys, and baby products at Hero Kidz.",

  keywords: [
    "Kids Toys",
    "Educational Toys",
    "Learning Toys",
    "Wooden Toys",
    "Kids Costume",
    "STEM Toys",
    "Hero Kidz",
    "Bangladesh Toy Store",
  ],

  openGraph: {
    type: "website",
    url: "https://hero-kidz-opal.vercel.app/",
    siteName: "Hero Kidz",
    title: "Hero Kidz | Kids Toys & Educational Products",
    description:
      "Shop educational toys, costumes, STEM toys and more for your kids.",

    images: [
      {
        url: "https://i.ibb.co/MD9dBCr8/Screenshot-3.png",
        width: 1200,
        height: 630,
        alt: "Hero Kidz Home Page",
      },
      {
        url: "https://i.ibb.co/PvpzGt2r/image.png",
        width: 1200,
        height: 630,
        alt: "Hero Kidz Products",
      },
      {
        url: "https://i.ibb.co/dJcFPwNP/image.png",
        alt: "Hero Kidz Logo",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Hero Kidz | Kids Toys & Educational Products",
    description:
      "Discover premium educational toys and kids products.",
    images: [
      "https://i.ibb.co/MD9dBCr8/Screenshot-3.png",
    ],
  },

  alternates: {
    canonical: "https://hero-kidz-opal.vercel.app/",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <NextAuthProvider>
    <html
      lang="en"
      className={`h-full antialiased`}
    >
      <body className={`${poppins.variable} min-h-full flex flex-col`}>
        <header className="py-2 md:w-11/12 mx-auto">
          <NavBar></NavBar>
        </header>
        <main className=" py-4 md:w-11/12 mx-auto min-h-[calc(100vh-303px)]">
          {children}
        </main>
        <footer className="">
          <Footer></Footer>
        </footer>
      </body>
    </html>
    </NextAuthProvider>
  );
}
