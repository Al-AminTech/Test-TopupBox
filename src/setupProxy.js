const { createProxyMiddleware } = require("http-proxy-middleware");

module.exports = function (app) {
  app.use(
    "/api",
    createProxyMiddleware({
      target: "https://sandbox.dashapi.topupbox.com/services",
      changeOrigin: true,
      pathRewrite: {
        '^/api': '',
      },
      headers: {
        Connection: 'keep-alive',
      },
    })
  );

  app.use(
    "/admin",
    createProxyMiddleware({
      target: "https://sandbox.adminapi.topupbox.com/services",
      changeOrigin: true,
      pathRewrite: {
        '^/admin': '',
      },
      headers: {
        Connection: 'keep-alive',
      },
    })
  );

  app.use(
    createProxyMiddleware('/cliq', {
      target: 'https://sandbox.api.topupcliq.com/services', // API endpoint 1
      changeOrigin: true,
      pathRewrite: {
        '^/cliq': '',
      },
      headers: {
        Connection: 'keep-alive',
      },
    })
  );

  app.use(
    createProxyMiddleware('/vas', {
      target: 'https://sandbox.vasapi.topupbox.com/services', // API endpoint 1
      changeOrigin: true,
      pathRewrite: {
        '^/vas': '',
      },
      headers: {
        Connection: 'keep-alive',
      },
    })
  );

  app.use(
    createProxyMiddleware('/enterpriseAPI', {
      target: 'https://sandbox-api.topupbox.com/services', // API endpoint 1
      changeOrigin: true,
      pathRewrite: {
        '^/enterpriseAPI': '',
      },
      headers: {
        Connection: 'keep-alive',
      },
    })
  );
};
