export const mfConfig = {
  name: "remote",
  filename: 'remoteEntry.js',
  exposes: {
    './RemoteContent': './src/RemoteContent.tsx',
  },
  remotes: {
    'vue_remote': 'vue_remote@http://localhost:3002/remoteEntry.js',
  },
  shared: ["react", "react-dom"],
};
