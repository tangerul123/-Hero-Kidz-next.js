import Products from '@/components/home/Products';
import React from 'react';



export const metadata = {
  title: "Products",
  description:
    "Browse our collection of educational toys, STEM kits, wooden toys, costumes, and kids products.",

  alternates: {
    canonical: "https://hero-kidz-opal.vercel.app/products",
  },

  openGraph: {
    title: "Products | Hero Kidz",
    description:
      "Browse our collection of educational toys, STEM kits, wooden toys, costumes, and kids products.",
    url: "https://hero-kidz-opal.vercel.app/products",
    images: [
      {
        url: "https://i.ibb.co/PvpzGt2r/image.png",
        width: 1200,
        height: 630,
        alt: "Hero Kidz Products",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Products | Hero Kidz",
    description:
      "Browse our collection of educational toys and kids products.",
    images: ["https://i.ibb.co/PvpzGt2r/image.png"],
  },
};

const page = () => {
    return (
        <div>
            <Products></Products>
        </div>
    );
};

export default page;