Basic project to learn CI/CD

Steps:
- Run "npm init -y"
- Create src/index.js
- Create test/index.test.js
- Create scripts/build.js
- Create .github\workflows\ci.yml
- Create .github\workflows\cd.yml

src/* is where the app code is
test/* is where all the app's tests are
scripts/build.js builds the app in a "dist" folder
.github\workflows\ci.yml runs the tests and the build on every pull request and push to main
.github\workflows\cd.yml publishes a GitHub Release (with dist zipped) when a version tag is pushed

Docs:
- GitHub Actions docs: https://docs.github.com/en/actions
- Node.js : https://nodejs.org/docs/latest/api/
- npm : https://docs.npmjs.com