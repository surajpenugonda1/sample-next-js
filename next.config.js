/** @type {import('next').NextConfig} */
const nextConfig = {
  // ✅ Proxy / Rewrites — hides third-party URLs from the browser
  async rewrites() {
    return [
      {
        source: '/api/proxy/:path*',                     // Browser calls this
        destination: 'https://jsonplaceholder.typicode.com/:path*', // Proxied here
      },
    ];
  },

  // ✅ Redirect example
  async redirects() {
    return [
      {
        source: '/old-page',
        destination: '/about',
        permanent: true,
      },
    ];
  },

  // ✅ Custom headers
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET, POST, PUT, DELETE, OPTIONS' },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
