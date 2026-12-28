import { defineConfig } from 'vite'
// import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import react from '@vitejs/plugin-react'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
// import babel from '@rolldown/plugin-babel'
import contentCollections from "@content-collections/vite";
import tailwindcss from '@tailwindcss/vite'
// import { cloudflare } from "@cloudflare/vite-plugin";

export default defineConfig({
    plugins: [
        // cloudflare({ viteEnvironment: { name: "ssr" } }),
        tanstackStart({
            router: {
                quoteStyle: "double"
            },
            prerender: {
                enabled: true,
                // Only prerender pages, never static assets. The prerenderer
                // crawls <a href> links and writes each response back to
                // dist/client as text, which corrupts binary files (e.g. the
                // full-size PNGs linked from the docs thumbnails) and
                // overwrites Vite's verbatim copy from public/.
                filter: (page) =>
                    !/\.(?:png|jpe?g|gif|webp|avif|svg|ico|pdf|zip|uf2)$/i.test(
                        page.path.split(/[?#]/)[0],
                    ),
            }
        }),
        react(),
        tailwindcss(),
        // babel({ presets: [reactCompilerPreset()] }),
        contentCollections()
    ],
})
