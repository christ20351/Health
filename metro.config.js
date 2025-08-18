const { getDefaultConfig } = require('expo/metro-config');
const config = getDefaultConfig(__dirname);
const { withNativeWind } = require('nativewind/metro');

// Ajouter ces résolveurs si nécessaire
config.resolver.alias = {
  // Résoudre les conflits de modules
  'react': require.resolve('react'),
  'react-native': require.resolve('react-native'),
};

// Configuration pour les SVG
config.transformer.babelTransformerPath = require.resolve('react-native-svg-transformer');
config.resolver.assetExts = config.resolver.assetExts.filter((ext) => ext !== 'svg');
config.resolver.sourceExts = [...config.resolver.sourceExts, 'svg'];

// Éviter les erreurs de cache
config.resetCache = true;

module.exports = config;
module.exports = withNativeWind(config, { input: './global.css' })