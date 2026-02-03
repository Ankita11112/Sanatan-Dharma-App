const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// If you want to keep your extraNodeModules polyfills, add them here safely like:
config.resolver.extraNodeModules = {
  ...(config.resolver.extraNodeModules || {}),
  "node:buffer": require.resolve("buffer/"),
  "node:crypto": require.resolve("react-native-crypto"),
  "node:stream": require.resolve("stream-browserify"),
  "node:events": require.resolve("events/"),
  "node:http": require.resolve("stream-http"),
  "node:https": require.resolve("https-browserify"),
  "node:os": require.resolve("os-browserify/browser"),
  "node:path": require.resolve("path-browserify"),
  "node:fs": require.resolve("react-native-level-fs"),
  "node:util": require.resolve("util/"),
};

module.exports = config;
