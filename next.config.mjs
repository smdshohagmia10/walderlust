/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'static.vecteezy.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com', // যদি আনস্প্ল্যাশ ব্যবহার করেন
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
