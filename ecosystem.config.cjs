module.exports = {
  apps: [
    {
      name: "tye-website",
      cwd: __dirname,
      script: "./node_modules/next/dist/bin/next",
      args: "start --hostname 127.0.0.1",
      interpreter: "node",
      instances: 1,
      exec_mode: "fork",
      watch: false,
      env_production: {
        NODE_ENV: "production",
        PORT: 3000,
      },
    },
  ],
};
