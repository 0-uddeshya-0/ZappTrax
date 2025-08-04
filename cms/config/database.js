module.exports = ({ env }) => ({
  connection: {
    client: 'postgres',
    connection: {
      host: env('DATABASE_HOST', 'postgres'),
      port: env.int('DATABASE_PORT', 5432),
      database: env('DATABASE_NAME', 'zapptrax_cms'),
      user: env('DATABASE_USERNAME', 'zapptrax'),
      password: env('DATABASE_PASSWORD', 'zapptrax123'),
      ssl: env.bool('DATABASE_SSL', false),
    },
    debug: false,
  },
});