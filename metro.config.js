const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');

 
/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {
  transformer: {
    getTransformOptions: async () => ({
      transform: {
        experimentalImportSupport: false,
        inlineRequires: true,
      },
    }),
  },
  resolver: {
    sourceExts: [
      'js',     // đặt ở đầu để tránh lỗi
      'json',
      'jsx',
      'mjs',
      'ts',
      'tsx',
      'cjs',
    ],
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);