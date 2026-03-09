module.exports = {
    content: [
        "../**/*.razor",  // Look in parent directory and all subdirectories
        "../**/*.cshtml",
        "../**/*.html",
        "./**/*.razor",   // Also look in current directory
        "./**/*.cshtml",
        "./**/*.html"
    ],
    theme: {
        extend: {},
    },
    plugins: [],
}