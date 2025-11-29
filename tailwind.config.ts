import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: "#00A651", // Medical Green
                    foreground: "#FFFFFF",
                    50: "#E6F6EC",
                    100: "#C0E8D0",
                    200: "#96D9B3",
                    300: "#6CC995",
                    400: "#42B978",
                    500: "#00A651",
                    600: "#008541",
                    700: "#006331",
                    800: "#004220",
                    900: "#002110",
                },
                secondary: {
                    DEFAULT: "#005EB8", // Trust Blue
                    foreground: "#FFFFFF",
                    50: "#E6EFF8",
                    100: "#C0D7ED",
                    200: "#96BFE2",
                    300: "#6CA7D7",
                    400: "#428FCC",
                    500: "#005EB8",
                    600: "#004B93",
                    700: "#00386E",
                    800: "#00264A",
                    900: "#001325",
                },
                background: "var(--background)",
                foreground: "var(--foreground)",
            },
            fontFamily: {
                sans: ["var(--font-inter)", "sans-serif"],
            },
        },
    },
    plugins: [],
};
export default config;
