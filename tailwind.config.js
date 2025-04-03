    // tailwind.config.js
    /** @type {import('tailwindcss').Config} */
    module.exports = {
        content: [
          "./index.html",
          "./src/**/*.{js,ts,jsx,tsx}",
        ],
        theme: {
          extend: {
            backgroundImage: {
              'dark-gradient': 'linear-gradient(135deg, var(--dark-200), var(--dark-300))',
            },
            colors: {
              'dark': {
                '100': '#0a0a0a', 
                '200': '#121212',
                '300': '#1e1e1e', 
                '400': '#2a2a2a',
                '500': '#363636', 
                '600': '#494949',

              },
              
            },
          },
        },
        plugins: [],
       
      };
      