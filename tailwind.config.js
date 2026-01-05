/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                ferrari: {
                    red: '#DC0000',
                    'red-dark': '#A80000',
                    yellow: '#FFF200',
                    black: '#0D0D0D',
                    gray: '#1A1A1A',
                }
            },
            fontFamily: {
                racing: ['Orbitron', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
