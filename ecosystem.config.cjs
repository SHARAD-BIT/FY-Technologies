module.exports = {
  apps: [
    {
      name: 'fytechnologies',
      cwd: '/var/www/fytechnologies',
      script: 'node_modules/.bin/next',
      args: 'start -p 3003 -H 127.0.0.1',
      env: {
        NODE_ENV: 'production',
        PORT: 3003,
        NEXT_PUBLIC_SITE_URL: 'https://fytechnologies.info',
      },
    },
  ],
};
