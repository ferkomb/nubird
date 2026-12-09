import { HtmlBasePlugin } from "@11ty/eleventy";
import { DateTime } from "luxon";

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("./src/styles.css");
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addFilter("postDate", (dateObj) => {
    return DateTime.fromJSDate(dateObj).toLocaleString(DateTime.DATE_MED);
  });
}

export const config = {
  dir: {
    input: "src",
    output: "docs",
    includes: "_includes",
  },
  markdownTemplateEngine: "njk",
  htmlTemplateEngine: "njk",
};
