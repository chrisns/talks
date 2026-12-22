module.exports = {
  plugins: [
    require("postcss-discard-comments"),
    require("postcss-use"),
    require("postcss-nested").default,
    require("postcss-for"),
    require("postcss-math"),
    require("postcss-simple-vars"),
    require("postcss-import"),
  ],
};
