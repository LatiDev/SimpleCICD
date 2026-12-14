function add(a, b) {
    return a + b
}

function sub(a, b) {
    return a - b
}

function main() {
    add(1, 1)
    sub(3, 2)
}

if (require.main === module) {
    main();
}

module.exports = { add, sub };
