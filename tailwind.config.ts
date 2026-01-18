import type { Config } from 'tailwindcss';

const config: Config = {
    content: [
        './pages/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#10B981',
                    dark: '#059669',
                },
                accent: {
                    DEFAULT: '#F59E0B',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                arabic: ['Cairo', 'Tajawal', 'Noto Sans Arabic', 'sans-serif'],
            },
        },
    },
    plugins: [],
};

export default config;