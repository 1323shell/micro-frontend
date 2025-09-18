export const mfConfig = {
  name: "host",
  exposes: {},
  remotes: {
    remote: 'remote@http://localhost:3001/remoteEntry.js',
  },
  shared: ["react", "react-dom"],
};
