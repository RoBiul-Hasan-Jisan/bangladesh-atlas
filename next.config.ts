import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",       // static site in ./out — drag it onto Netlify
  trailingSlash: true,
};

export default nextConfig;
