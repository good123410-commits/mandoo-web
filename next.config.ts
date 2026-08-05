import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.55.111"],
};

export default function nextConfigWrapper() {
  return nextConfig;
}
