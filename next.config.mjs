/** @type {import('next').NextConfig} */
export default { experimental: { inlineCss: true }, turbopack: { root: import.meta.dirname }, output: 'export', trailingSlash: true, images: { unoptimized: true }, devIndicators: false };
