import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The homepage is one static file: public/home.html.
  // Its "What have you made lately?" list is read from public/log.txt.
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/home.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
  // The earlier pages stay in the code but lead to the new homepage.
  async redirects() {
    return [
      { source: "/work", destination: "/", permanent: false },
      { source: "/how-i-think", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
