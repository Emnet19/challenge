const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function safeposition(n, k) {
    let safe = 0;

    for (let i = 1; i <= n; i++) {
        safe = (safe + k) % i;
    }

    return safe + 1;
}

rl.question("Enter total number of people: ", (n) => {
    rl.question("Enter the step number: ", (k) => {
        n = parseInt(n);
        k = parseInt(k);

        const survivor = safeposition(n, k);

        console.log(`Safe position is: ${survivor}`);

        rl.close();
    });
});