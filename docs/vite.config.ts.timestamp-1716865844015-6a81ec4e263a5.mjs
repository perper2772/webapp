// vite.config.ts
import path from "path";
import { defineConfig, loadEnv } from "file:///E:/opensource/kdocs/node_modules/.pnpm/vite@4.4.8_@types+node@20.4.7_sass@1.64.2/node_modules/vite/dist/node/index.js";
import vueJsx from "file:///E:/opensource/kdocs/node_modules/.pnpm/@vitejs+plugin-vue-jsx@3.0.1_vite@4.4.8_vue@3.3.4/node_modules/@vitejs/plugin-vue-jsx/dist/index.mjs";
import vueSetupExtend from "file:///E:/opensource/kdocs/node_modules/.pnpm/vite-plugin-vue-setup-extend@0.4.0_vite@4.4.8/node_modules/vite-plugin-vue-setup-extend/dist/index.mjs";
var __vite_injected_original_dirname = "E:\\opensource\\kdocs\\docs";
var alias = [
  {
    find: "~/",
    replacement: `${path.resolve(__vite_injected_original_dirname, "./.vitepress/vitepress")}/`
  }
];
if (process.env.DOC_ENV !== "production") {
  alias.push(
    {
      find: /^element-plus(\/(es|lib))?$/,
      replacement: path.resolve("../", "packages/element-plus/index.ts")
    },
    {
      find: /^element-plus\/(es|lib)\/(.*)$/,
      replacement: `${path.resolve("../", "packages")}/$2`
    }
  );
}
var vite_config_default = defineConfig(async ({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [vueJsx(), vueSetupExtend()],
    // MarkdownTransform(),
    resolve: {
      // alias,
    },
    server: {
      host: "0.0.0.0",
      https: false
    }
  };
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJFOlxcXFxvcGVuc291cmNlXFxcXGtkb2NzXFxcXGRvY3NcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIkU6XFxcXG9wZW5zb3VyY2VcXFxca2RvY3NcXFxcZG9jc1xcXFx2aXRlLmNvbmZpZy50c1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vRTovb3BlbnNvdXJjZS9rZG9jcy9kb2NzL3ZpdGUuY29uZmlnLnRzXCI7aW1wb3J0IHBhdGggZnJvbSAncGF0aCdcbmltcG9ydCB7IGRlZmluZUNvbmZpZywgbG9hZEVudiB9IGZyb20gJ3ZpdGUnXG4vLyBpbXBvcnQgeyBNYXJrZG93blRyYW5zZm9ybSB9IGZyb20gJy4vLnZpdGVwcmVzcy9wbHVnaW5zL21hcmtkb3duLXRyYW5zZm9ybSdcbmltcG9ydCB2dWVKc3ggZnJvbSAnQHZpdGVqcy9wbHVnaW4tdnVlLWpzeCdcbmltcG9ydCB2dWVTZXR1cEV4dGVuZCBmcm9tICd2aXRlLXBsdWdpbi12dWUtc2V0dXAtZXh0ZW5kJyAvLyBcdThCQkVcdTdGNkVuZW1lXHU1QzVFXHU2MDI3XG5cbmltcG9ydCB0eXBlIHsgQWxpYXMgfSBmcm9tICd2aXRlJ1xuXG5jb25zdCBhbGlhczogQWxpYXNbXSA9IFtcbiAge1xuICAgIGZpbmQ6ICd+LycsXG4gICAgcmVwbGFjZW1lbnQ6IGAke3BhdGgucmVzb2x2ZShfX2Rpcm5hbWUsICcuLy52aXRlcHJlc3Mvdml0ZXByZXNzJyl9L2AsXG4gIH0sXG5dXG5pZiAocHJvY2Vzcy5lbnYuRE9DX0VOViAhPT0gJ3Byb2R1Y3Rpb24nKSB7XG4gIGFsaWFzLnB1c2goXG4gICAge1xuICAgICAgZmluZDogL15lbGVtZW50LXBsdXMoXFwvKGVzfGxpYikpPyQvLFxuICAgICAgcmVwbGFjZW1lbnQ6IHBhdGgucmVzb2x2ZSgnLi4vJywgJ3BhY2thZ2VzL2VsZW1lbnQtcGx1cy9pbmRleC50cycpLFxuICAgIH0sXG4gICAge1xuICAgICAgZmluZDogL15lbGVtZW50LXBsdXNcXC8oZXN8bGliKVxcLyguKikkLyxcbiAgICAgIHJlcGxhY2VtZW50OiBgJHtwYXRoLnJlc29sdmUoJy4uLycsICdwYWNrYWdlcycpfS8kMmAsXG4gICAgfVxuICApXG59XG5cbmV4cG9ydCBkZWZhdWx0IGRlZmluZUNvbmZpZyhhc3luYyAoeyBtb2RlIH0pID0+IHtcbiAgY29uc3QgZW52ID0gbG9hZEVudihtb2RlLCBwcm9jZXNzLmN3ZCgpLCAnJylcblxuICByZXR1cm4ge1xuICAgIHBsdWdpbnM6IFt2dWVKc3goKSwgdnVlU2V0dXBFeHRlbmQoKV0sIC8vIE1hcmtkb3duVHJhbnNmb3JtKCksXG4gICAgcmVzb2x2ZToge1xuICAgICAgLy8gYWxpYXMsXG4gICAgfSxcbiAgICBzZXJ2ZXI6IHtcbiAgICAgIGhvc3Q6ICcwLjAuMC4wJyxcbiAgICAgIGh0dHBzOiBmYWxzZSxcbiAgICB9LFxuICB9XG59KVxuIl0sCiAgIm1hcHBpbmdzIjogIjtBQUFrUSxPQUFPLFVBQVU7QUFDblIsU0FBUyxjQUFjLGVBQWU7QUFFdEMsT0FBTyxZQUFZO0FBQ25CLE9BQU8sb0JBQW9CO0FBSjNCLElBQU0sbUNBQW1DO0FBUXpDLElBQU0sUUFBaUI7QUFBQSxFQUNyQjtBQUFBLElBQ0UsTUFBTTtBQUFBLElBQ04sYUFBYSxHQUFHLEtBQUssUUFBUSxrQ0FBVyx3QkFBd0IsQ0FBQztBQUFBLEVBQ25FO0FBQ0Y7QUFDQSxJQUFJLFFBQVEsSUFBSSxZQUFZLGNBQWM7QUFDeEMsUUFBTTtBQUFBLElBQ0o7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLGFBQWEsS0FBSyxRQUFRLE9BQU8sZ0NBQWdDO0FBQUEsSUFDbkU7QUFBQSxJQUNBO0FBQUEsTUFDRSxNQUFNO0FBQUEsTUFDTixhQUFhLEdBQUcsS0FBSyxRQUFRLE9BQU8sVUFBVSxDQUFDO0FBQUEsSUFDakQ7QUFBQSxFQUNGO0FBQ0Y7QUFFQSxJQUFPLHNCQUFRLGFBQWEsT0FBTyxFQUFFLEtBQUssTUFBTTtBQUM5QyxRQUFNLE1BQU0sUUFBUSxNQUFNLFFBQVEsSUFBSSxHQUFHLEVBQUU7QUFFM0MsU0FBTztBQUFBLElBQ0wsU0FBUyxDQUFDLE9BQU8sR0FBRyxlQUFlLENBQUM7QUFBQTtBQUFBLElBQ3BDLFNBQVM7QUFBQTtBQUFBLElBRVQ7QUFBQSxJQUNBLFFBQVE7QUFBQSxNQUNOLE1BQU07QUFBQSxNQUNOLE9BQU87QUFBQSxJQUNUO0FBQUEsRUFDRjtBQUNGLENBQUM7IiwKICAibmFtZXMiOiBbXQp9Cg==
