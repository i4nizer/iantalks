
//

export default defineNuxtConfig({
	app: {
		head: {
			link: [
				{ rel: "icon", href: "/favicon.ico", sizes: "any" },
				{
					rel: "icon",
					type: "image/png",
					sizes: "32x32",
					href: "/favicon-32x32.png",
				},
				{
					rel: "icon",
					type: "image/png",
					sizes: "16x16",
					href: "/favicon-16x16.png",
				},
				{
					rel: "apple-touch-icon",
					sizes: "180x180",
					href: "/apple-touch-icon.png",
				},
				{ rel: "manifest", href: "/site.webmanifest" },
			],
			meta: [{ name: "theme-color", content: "#000000" }],
		},
	},
	compatibilityDate: "2025-07-15",
	devtools: { enabled: true },
})
