import vue from "@vitejs/plugin-vue";

// `toranpu-hand` is the package's element, not a Vue component.
export default {
  plugins: [vue({ template: { compilerOptions: { isCustomElement: (tag) => tag === "toranpu-hand" } } })],
};
