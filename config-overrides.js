// /* config-overrides.js */

// module.exports = {
//     // The function to use to create a webpack dev server configuration when running the development
//     // server with 'npm run start' or 'yarn start'.
//     // Example: set the dev server to use a specific certificate in https.
//     devServer: function (configFunction) {
//       // Return the replacement function for create-react-app to use to generate the Webpack
//       // Development Server config. "configFunction" is the function that would normally have
//       // been used to generate the Webpack Development server config - you can use it to create
//       // a starting configuration to then modify instead of having to create a config from scratch.
//       return function (proxy, allowedHost) {
//         // Create the default config by calling configFunction with the proxy/allowedHost parameters
//         const config = configFunction(proxy, allowedHost);

//         config.headers = {
//           'Access-Control-Allow-Origin': '*',
//           'Access-Control-Allow-Methods': 'GET',
//           'Access-Control-Allow-Headers': 'X-Requested-With, content-type, Authorization',
//         };

//         // Return your customised Webpack Development Server config.
//         return config;
//       };
//     },
//   };

const webpack = require('webpack')

module.exports = function override(config, env) {
  const fallback = config.resolve.fallback || {}
  Object.assign(fallback, {
    crypto: require.resolve('crypto-browserify'),
    stream: require.resolve('stream-browserify'),
    assert: require.resolve('assert'),
    http: require.resolve('stream-http'),
    https: require.resolve('https-browserify'),
    os: require.resolve('os-browserify'),
    url: require.resolve('url'),
    zlib: require.resolve("browserify-zlib"),
    vm: require.resolve("vm-browserify")
  })
  config.resolve.fallback = fallback
  config.plugins = (config.plugins || []).concat([
    new webpack.ProvidePlugin({
      process: 'process/browser',
      Buffer: ['buffer', 'Buffer'],
    }),
  ])
  config.ignoreWarnings = [/Failed to parse source map/]
  return config
}