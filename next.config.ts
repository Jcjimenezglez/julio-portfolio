import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@react-pdf/renderer"],
  outputFileTracingIncludes: {
    "/api/resume": ["./assets/Julio-Jimenez-Resume.pdf"],
  },
};

export default nextConfig;
