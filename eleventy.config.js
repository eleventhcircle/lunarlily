const pluginRss = require("@11ty/eleventy-plugin-rss");

module.exports = function (eleventyConfig) {
    eleventyConfig.addPassthroughCopy("src/graphics");
    eleventyConfig.addPassthroughCopy("src/styles");
    eleventyConfig.addPassthroughCopy("src/scripts");
    eleventyConfig.addPassthroughCopy("src/robots.txt");
    eleventyConfig.addPassthroughCopy("src/fonts");
    eleventyConfig.addPassthroughCopy("src/journal/images");

    eleventyConfig.addPlugin(pluginRss);

    eleventyConfig.addCollection("tagslist", function(collectionApi) {
        let tagslist = new Set();
        let journalposts = collectionApi.getFilteredByTag("journals");
        journalposts.forEach(j => {
            let jtags = j.data.journaltags;
            jtags.forEach(t => tagslist.add(t));
        });
        return Array.from(tagslist).sort();
    });

    eleventyConfig.addFilter("filterByTag", function(posts, tag) {
        tag = tag.toLowerCase();
        let result = posts.filter(p => {
            let tags = p.data.journaltags.map(s => s.toLowerCase());
            return tags.includes(tag);
        });
        return result;
    });

    // emoji shortcode (heavily referenced from renkotsuban > https://renkotsuban.com/posts/2026-07-13-The-Weekly-Measure-2026-W29.html)
    eleventyConfig.addShortcode(
        "emoji",
        (file) =>
            `<span aria-hidden="true" class="emoji-span" role="image"><img src="/graphics/emoji/bunhd_${file}.png" alt="emoji: bunhd_${file}" class="emoji-img"></span>`
    );

    return {
        dir: {
            input: "src",
            output: "public",
            includes: "_includes",
        },
    };
};