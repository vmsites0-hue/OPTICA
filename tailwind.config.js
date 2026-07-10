/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./index.html'],
    safelist: [
        'shadow-sm',
        'text-navy-900',
    ],
    theme: {
        extend: {
            colors: {
                navy: {
                    50: '#f1f5f9',
                    100: '#dbe4f0',
                    200: '#bccfe3',
                    300: '#9db8d6',
                    400: '#7e9fca',
                    500: '#6483b8',
                    600: '#4d6da3',
                    700: '#39548a',
                    800: '#263d71',
                    900: '#142d5e',
                    950: '#0a1f33',
                },
                gold: {
                    50: '#fffdf6',
                    100: '#fefae4',
                    200: '#fcf3c8',
                    300: '#f9e9a0',
                    400: '#f5d964',
                    500: '#dfc03c',
                    600: '#c79820',
                    700: '#a87715',
                    800: '#8b5810',
                    900: '#6e460f',
                },
                warm: {
                    50: '#faf9f7',
                    100: '#f5f3f0',
                    200: '#ece8e2',
                    300: '#ddd6cb',
                }
            },
            fontFamily: {
                display: ['"Playfair Display"', 'Georgia', 'serif'],
                body: ['"Inter"', 'system-ui', 'sans-serif'],
            },
            lineHeight: {
                display: '1.15',
                snug: '1.35',
            },
        }
    },
    plugins: [],
}
