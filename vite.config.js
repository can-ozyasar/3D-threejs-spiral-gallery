import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [{
    name: 'archive-hr-mode',
    configureServer(server) {
      server.middlewares.use(blockArchivedHrRoute);
    },
    configurePreviewServer(server) {
      server.middlewares.use(blockArchivedHrRoute);
    },
  }],
  server: {
    port: 5174,
    open: false,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
    },
  },
});

function blockArchivedHrRoute(req, res, next) {
  const path = req.url?.split('?')[0];
  if (path !== '/hr.html' && path !== '/hr' && path !== '/hr/') return next();
  res.statusCode = 404;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.end('Bu sayfa şu anda yayında değil.');
}
