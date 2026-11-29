
module.exports = {
  branches: [
    "develop",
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
