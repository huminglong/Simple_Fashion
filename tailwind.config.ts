import type { Config } from 'tailwindcss'

export default {
    content: [
        './app/**/*.{js,ts,jsx,tsx}',
        './components/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                background: '#ffffff',
                foreground: '#0a0a0a',
                muted: '#f4f4f5',
                accent: {
                    beige: '#e9e4db',
                    navy: '#0e2a47'
                },
                brand: {
                    primary: '#111111',
                    secondary: '#6b7280'
                }
            }
        }
    },
    plugins: [],
} satisfies Config
