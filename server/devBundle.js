import webpack from 'webpack'; // Import webpack itself (compiler API)
import webpackMiddleware from 'webpack-dev-middleware'; // Middleware that lets Express serve webpack bundles from memory
import WebpackHotMiddleware from 'webpack-hot-middleware'; // Middleware that enables Hot Module Replacement (HMR)

import config from '../config/config';
import webpackConfig from '../webpack.config.client'; // The Webpack configuration file for the client (React)

/**
 * Sets up Webpack middleware for development.
 * - Compiles React code in memory (no need for bundle.js on disk).
 * - Enables Hot Module Replacement (HMR) for fast reloads.
 * - Only runs in development mode.
 *
 * @param {Object} app - The Express app instance
 */

const compile = (app) => {
  if (config.env == 'development') {
    // Create a Webpack compiler using the provided config
    const compiler = webpack(webpackConfig);

    // Setup dev middleware to serve bundle from memory
    const middleware = webpackMiddleware(compiler, {
      publicPath: webpackConfig.output.publicPath, // match the client build output
    });

    // Attach middleware to Express
    app.use(middleware);

    // Attach Hot Middleware (HMR transport layer)
    app.use(WebpackHotMiddleware(compiler));
  }
};

// Export an object with the compile function
export default {
  compile,
};
