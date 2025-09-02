/* eslint-disable @typescript-eslint/no-explicit-any */
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import compression from "vite-plugin-compression";
import { visualizer } from "rollup-plugin-visualizer";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), "");
    return {
        define: {
            "process.env": env
        },
        server: {
            watch: {
                usePolling: true
            },
            host: true,
            strictPort: true,
            port: 3000
        },
        preview: {
            allowedHosts: ["wdmt.cloudclickup.com"],
            host: true,
            port: 3000
        },
        plugins: [
            react(),
            compression({ algorithm: "gzip" }),
            visualizer({ open: false })
        ],
        resolve: {
            preserveSymlinks: true,
            alias: {
                "~": path.resolve(__dirname, "node_modules"),
                "@": path.resolve(__dirname, "./src/"),
                components: `${path.resolve(__dirname, "./src/components/")}`,
                public: `${path.resolve(__dirname, "./public/")}`,
                pages: path.resolve(__dirname, "./src/pages"),
                store: path.resolve(__dirname, "./src/store"),
                shared: path.resolve(__dirname, "./src/shared"),
                interfaces: path.resolve(__dirname, "./src/interfaces"),
                services: path.resolve(__dirname, "./src/services"),
                assets: path.resolve(__dirname, "./src/assets")
            }
        },
        build: {
            rollupOptions: {
                output: {
                    manualChunks(id: any) {
                        if (id.includes("node_modules")) {
                            return id
                                .toString()
                                .split("node_modules/")[1]
                                .split("/")[0]
                                .toString();
                        }
                    }
                }
            }
        }
    };
});

