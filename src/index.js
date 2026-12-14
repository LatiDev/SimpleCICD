function main() {
    console.log("Hello !");
}

if (require.main === module) {
    main();
}

module.exports = { main };
