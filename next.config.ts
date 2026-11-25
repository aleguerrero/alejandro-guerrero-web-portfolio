import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow devices on the local network (e.g. your phone) to load dev resources
  // like HMR. The wildcard covers IP changes from the router's DHCP.
  allowedDevOrigins: ["192.168.1.65", "192.168.1.*", "192.168.0.*"],
};

export default nextConfig;
