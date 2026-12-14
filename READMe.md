Basic project to learn CI/CD

Steps:
- Run "npm init -y"
- Create src/index.js
- Create test/index.test.js
- Create scripts/build.js
- Create .github\workflows\ci.yml


src/* is where the app code is
test/* is where all the app's tests are
scripts/build.js builds the app in a "dist" folder
.github\workflows\ci.yml enables github to publish the builded app

Docs:
- GitHub Actions docs: https://docs.github.com/en/actions
- Node.js : https://nodejs.org/docs/latest/api/
- npm : https://docs.npmjs.com