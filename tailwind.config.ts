import type { Config } from 'tailwindcss';
const config: Config = { content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ink: '#10243A', teal: '#12A995', mist: '#F5F7FA' }, boxShadow: { soft: '0 12px 36px rgba(16,36,58,.07)' } } }, plugins: [] };
export default config;
