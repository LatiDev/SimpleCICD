function add(a, b) {
    return a + b
}

function main() {
    add(1, 1)
}

if (require.main === module) {
    main();
}

module.exports = { add };
