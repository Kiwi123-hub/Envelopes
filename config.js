// Sharing settings. Leave firebase as null to keep entries on each phone only.
// To share one list between phones, paste your Firebase web app config here (see README.md).
window.APP_CONFIG = {
  firebase: null,
  /* Example:
  firebase: {
    apiKey: "...",
    authDomain: "your-project.firebaseapp.com",
    projectId: "your-project",
    appId: "..."
  },
  */
  // A private family code. Both phones must use the same one. Make it long and hard to guess.
  boardCode: "change-this-to-a-long-secret-code"
};
