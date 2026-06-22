/** @type {import('next-sitemap').IConfig} */
const config = {
  siteUrl: "https://theegracegarden.com",
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  outDir: "./public",
  additionalPaths: async () => {
    return [
      {
        loc: "/",
        changefreq: "weekly",
        priority: 1.0,
        lastmod: new Date().toISOString(),
      },
    ];
  },
};

module.exports = config;
