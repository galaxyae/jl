/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          slate: {
            50: '#f0f7f9',
            100: '#d9eef3',
            200: '#b8dfe9',
            300: '#8bc9d9',
            400: '#5aabbf',
            500: '#3e8fa5',
            600: '#35738b',
            700: '#2f5f72',
            800: '#2d505f',
            900: '#294451',
          },
          teal: {
            50: '#f0fafb',
            100: '#d8f3f6',
            200: '#b6e7ee',
            300: '#84d5e1',
            400: '#4bbdcc',
            500: '#2fa1b3',
            600: '#288297',
            700: '#26697b',
            800: '#265666',
            900: '#244857',
          },
          cyan: {
            50: '#ecfeff',
            100: '#cff9fe',
            200: '#a4f1fc',
            300: '#66e5f8',
            400: '#21ceed',
            500: '#05afd3',
            600: '#078db1',
            700: '#0d7090',
            800: '#145b75',
            900: '#154c63',
          },
        },
      },
    },
  },
  plugins: [],
};
