import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components ainda não é totalmente suportado no Cloudflare
  // https://github.com/opennextjs/opennextjs-cloudflare/pull/1318
};

export default nextConfig;
