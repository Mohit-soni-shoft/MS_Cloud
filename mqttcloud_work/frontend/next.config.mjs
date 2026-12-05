/** @type {import('next').NextConfig} */
// On Vercel set BACKEND_URL (e.g. https://mscloud-api.onrender.com). Browser calls to /api/* are
// forwarded to the FastAPI backend, so Admin (/) and Client (/portal) work from ONE web address.
const backend = (process.env.BACKEND_URL || '').replace(/\/+$/, '');
const nextConfig = {
  async rewrites() {
    return backend ? [{ source: '/api/:path*', destination: `${backend}/api/:path*` }] : [];
  },
};
export default nextConfig;
