const ReactRefreshWebpackPlugin = require('@pmmmwh/react-refresh-webpack-plugin');
const path = require('path');
const webpack = require('webpack');
const CURRENT_WORKING_DIR = process.cwd();

console.log(`Current directory: ${process.cwd()}`);

//This will determine how webpack budles the code and where the budled code will be placed
const config = {
  name: 'browser',
  mode: 'development', //Set the process.env.NODE_ENV
  devtool: 'cheap-module-source-map',
  // devtool: 'eval-source-map', //Provide a way of mapping code within compress file back to its original to aid debugging
  entry: [
    'webpack-hot-middleware/client?reload=true',
    path.join(CURRENT_WORKING_DIR, 'client/main.js'),
  ],
  output: {
    path: path.join(CURRENT_WORKING_DIR, '/dist'),
    filename: 'bundle.js',
    publicPath: '/dist/', //base path for all assets in the application
  },
  module: {
    //Rule for the file extension to be used
    rules: [
      {
        test: /\.jsx?$/,
        exclude: /node_modules/,
        use: {
          loader: require.resolve('babel-loader'),
          options: {
            presets: ['@babel/preset-env', '@babel/preset-react'],
            plugins: [
              require.resolve('react-refresh/babel'), // 🔥 enable fast refresh
            ],
          },
        },
      },
      {
        test: /\.(ttf|eot|svg|gif|jpg|png)(\?[\s\S]+)?$/,
        type: 'asset',
        parser: {
          dataUrlCondition: {
            maxSize: 8 * 1024, // 8kb
            //Small images (≤ 8KB) → inlined as Base64.
            //Larger images → copied as files.
          },
        },
      },
    ],
  },
  plugins: [
    new webpack.HotModuleReplacementPlugin(),
    new webpack.NoEmitOnErrorsPlugin(),
    new ReactRefreshWebpackPlugin({
      overlay: false, // disable WDS-based error overlay
    }),
  ],
};

module.exports = config;
