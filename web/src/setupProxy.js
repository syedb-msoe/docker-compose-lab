const { createProxyMiddleware } = require("http-proxy-middleware");

module.exports = function(app) {
  app.use(
    "/api",
    createProxyMiddleware({
      target: "0.0.0.0",
      pathRewrite: { "^/api": "" }
    })
  );
};