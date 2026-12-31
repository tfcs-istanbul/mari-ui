// @storybook/test-runner bu paketi koşulsuz yükler; asıl paket yaması olmayan
// htmlparser2 3 / domutils 1 zincirini getiriyor (pnpm-workspace.yaml → overrides).
// Story testlerinde HTML snapshot'ı yok; serializer hiçbir değeri üstlenmez.
module.exports = { test: () => false, print: (value) => String(value) };
