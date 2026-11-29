module.exports = {
  branches: [
    {
      name: "develop",
      prerelease: true
    },
    {
      name: "feat-docker-multicloud-deployment",
      prerelease: true
    }
  ],

  plugins: [
    "@semantic-release/commit-analyzer",
    "@semantic-release/release-notes-generator",
    "@semantic-release/github"
  ]
};
