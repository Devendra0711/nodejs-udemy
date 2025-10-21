// npm i @types/node
// npm i express
// npm i @types/express

const express = require('express');
const app = express();

app.get('/', function (req, res) {
  res.end('Homepage');
});

app.get('/conatct-us', function (req, res) {
  res.end('You can contact me at email: dev@test.com');
});

app.get('/tweets', function (req, res) {
  res.end('Here are your tweets: Tweet-1');
});

app.post('/tweets', function (req, res) {
  res.status(201).end('Tweet created Successfully');
});

app.listen(8000, () => console.log(` server is running on Port 8000`));

// Semantic versioning

// Version 4.21.1

// 4 → Major version

// 21 → Minor version

// 1 → Patch version

// If you are making small or optional updates (like minor fixes or non-breaking improvements), you should only increment the patch version.

// Definition
// PATCH:- Incremented for backward-compatible bug fixes.These updates address issues without adding new functionality or breaking anything.For instance, 1.2.3 to 1.2.4 signals a bug fix that doesn't affect compatibility.

// Added a new feature but old will also work
// 1. There is a new feature
// 2. Nothing will break

// MINOR: - Incremented when new functionality is added in a backward-compatible way. This means that exixting code should continue to work, but new features are available.
// For Example:- 1.2.0 to 1.3.0 suggests that new feature are introduced without breaking compatibility.

// Major:- Incremented when there are incompatible API changes.These chnages may break existing functionality or require modfications in dependent code.
// For Example:- 1.0.0 to 2.0.0 indicates a significant chnage that may require users to update their code.

// if we put ~ sign infront of version(~4.21.1) then 👉 Allow updates to the patch version, but lock the minor version.

// In other words:

// It will accept updates such as 4.21.2, 4.21.3, etc.

// But not 4.22.0 or higher minor versions.

//So it’s useful when you want to get bug fixes but avoid new features that might break compatibility.

// If you put a caret (^) in front of a version like ^4.21.1, it means:

// 👉 Allow updates to minor and patch versions, but lock the major version.

// In other words:

// It will accept updates such as 4.22.0, 4.23.5, etc.

// But not 5.0.0 or higher major versions.

// ✅ Example:
// ^4.21.1 → allows versions >=4.21.1 and <5.0.0

// So it’s commonly used when you want all backward-compatible updates (both features and fixes) but want to avoid breaking changes that might come with a new major version.