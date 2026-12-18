// Evita que el observador del archivo recargue datos antiguos entre escrituras.
process.env.NODE_ENV = 'production';
await import('json-server/lib/bin.js');
