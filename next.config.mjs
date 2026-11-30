/** @type {import('next').NextConfig} */
const nextConfig = {
  // The site reads content/ from disk at build time; include it in serverless traces just in case.
  outputFileTracingIncludes: { "/**/*": ["./content/**/*"] },
  poweredByHeader: false,
};
export default nextConfig;
