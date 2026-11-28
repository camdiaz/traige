module.exports = (options, webpack) => {
  const lazyImports = [
    '@nestjs/microservices/microservices-module',
    '@nestjs/websockets/socket-module',
    'cache-manager',
    'class-validator',
    'class-transformer/storage',
  ];

  return {
    ...options,
    // Sin externals: todo queda en el bundle (rxjs, typeorm, nestjs, pg...)
    // Solo excluimos addons nativos (.node) que webpack no puede procesar
    externals: [],
    plugins: [
      ...options.plugins,
      new webpack.IgnorePlugin({
        checkResource(resource) {
          if (lazyImports.includes(resource)) {
            try {
              require.resolve(resource);
            } catch {
              return true;
            }
          }
          return false;
        },
      }),
    ],
  };
};
