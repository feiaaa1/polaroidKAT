/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			fontFamily: {
				display: ['"Playfair Display"', "serif"],
				body: ['"Inter"', "system-ui", "sans-serif"],
			},
			colors: {
				"christmas-red": "#C41E3A",
				"christmas-green": "#006A4E",
				"christmas-gold": "#FFD700",
				"christmas-silver": "#C0C0C0",
			},
			animation: {
				"snow-fall": "snowFall 6s linear infinite",
				"snow-float": "snowFloat 3s ease-in-out infinite",
			},
			keyframes: {
				snowFall: {
					"0%": { transform: "translateY(-10px) rotate(0deg)" },
					"100%": { transform: "translateY(100vh) rotate(360deg)" },
				},
				snowFloat: {
					"0%, 100%": { transform: "translateY(0px)" },
					"50%": { transform: "translateY(-10px)" },
				},
			},
		},
	},
	plugins: [],
};
