module.exports = {
  server: {
    baseDir: ".",
    index: "H2C-mockup.html"
  },
  files: ["*.html", "*.css", "*.js"],
  ignore: [
    "node_modules/**/*",
    ".git/**/*",
    "**/.git/**/*",
    "**/*.log",
    "**/.DS_Store",
    "package-lock.json"
  ],
  port: 3000,
  open: "/H2C-mockup.html",
  notify: false
};





