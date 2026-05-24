/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#5e783a",
                primary_fg: '#f9f8f6',
                primary_dark: "#4a5d3a",
                secondary: '#ede8de',
                secondary_fg: '#43532d',
            },
        },
    },
    plugins: [],
}
