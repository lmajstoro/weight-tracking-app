module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          root: ['./src'],
          extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
          alias: {
            '@domain': './src/domain',
            '@data': './src/data',
            '@presentation': './src/presentation',
            '@shared': './src/shared',
          },
        },
      ],
    ],
  };
};


