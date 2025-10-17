/** @type {import('next-sitemap').IConfig} */
const siteUrl = "https://www.Tadashi.com/";

module.exports = {
  siteUrl,
  generateRobotsTxt: true,
  changefreq: "monthly",
  priority: 0.7,
  sitemapSize: 5000,

  exclude: ["/books", "/resume", "/"],

  additionalPaths: async () => {
    const additionalPaths = ["/books", "/resume", "/"];

    return additionalPaths.map((path) => ({
      loc: `${siteUrl}${path === "/" ? "" : path}`,
      lastmod: new Date().toISOString(),
      changefreq: "monthly",
      priority: path === "/" ? 1.0 : 0.7,
    }));
  },
};
