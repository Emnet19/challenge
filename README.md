### CAPTURED SERVIVAL

## In this challeng I have learnt how to find the surviver by using the josephusSimulation in which he derived this formula while he was attacked by Rome the code for the ellimination is 

function josephusSimulation(n, k) {
    let people = [];

    for (let i = 1; i <= n; i++) {
        people.push(i);
    }

    let index = 0;

    while (people.length > 1) {
        index = (index + k) % people.length;
        const removed = people.splice(index, 1)[0];

        console.log(`Person ${removed} is eliminated`);
    }

    console.log(`\nSurvivor: Person ${people[0]}`);
}

josephusSimulation(7, 2);


### GEEZE TO ARABIC CONVERTOR

##`1