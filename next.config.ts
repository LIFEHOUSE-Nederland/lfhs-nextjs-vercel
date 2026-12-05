import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Alleen voor `next dev`: Next.js blokkeert dev-resources (/_next/hmr) van een
  // ander hostname dan localhost. Dit laat testen vanaf telefoon of tablet op het
  // lokale netwerk toe. Heeft geen effect op de static export.
  allowedDevOrigins: ["192.168.2.*"],
};

export default nextConfig;
