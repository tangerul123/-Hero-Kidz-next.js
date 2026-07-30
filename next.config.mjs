/** @type {import('next').NextConfig} */
import dns from "dns";

dns.setDefaultResultOrder("ipv4first");


const nextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.ibb.co.com',
        
      },
    ],
  },
};

export default nextConfig;
