/** @type {import('next').NextConfig} */
const nextConfig: import('next').NextConfig = {
  // This forces Next.js to use Webpack instead of Turbopack
  future: {
    // This disables Turbopack
    turbo: {
      enabled: false,
    },
  },
};

module.exports = nextConfig;


