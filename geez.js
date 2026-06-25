// function arabicToGeez(num) {
//     if (typeof num !== 'number' || isNaN(num) || num <= 0 || !Number.isInteger(num)) {
//         return "Input must be a positive integer.";
//     }

//     // Ge'ez numeral maps
//     const ones = ["", "፩", "፪", "፫", "፬", "፭", "፮", "፯", "፮", "፱"];
//     const tens = ["", "፲", "፳", "፴", "፵", "፶", "፷", "፸", "፹", "፺"];

//     // Helper to convert any 2-digit segment (0-99)
//     function convertSegment(n) {
//         let t = Math.floor(n / 10);
//         let o = n % 10;
//         return tens[t] + ones[o];
//     }

//     let result = "";
//     let place = 0; // Tracks whether we are at units, hundreds (፻), ten-thousands (፼), etc.

//     while (num > 0) {
//         let segment = num % 100;
//         num = Math.floor(num / 100);

//         let segmentGeez = convertSegment(segment);

//         if (segment > 0 || place > 0) {
//             let separator = "";
            
//             if (place > 0) {
//                 // Alternates separators: odd places get ፻ (100), even places get ፼ (10,000)
//                 separator = (place % 2 === 1) ? "፻" : "፼";
//             }

//             // Rule: The prefix '፩' (1) is omitted before '፻' (100) if it stands alone,
//             // but kept if it's part of a larger chain or before '፼' (10,000).
//             if (segmentGeez === "፩" && separator === "፻" && num === 0) {
//                 segmentGeez = "";
//             }

//             result = segmentGeez + separator + result;
//         }
//         place++;
//     }

//     return result;
// }

// // --- Test Cases ---
// console.log(arabicToGeez(1));          // ፩
// console.log(arabicToGeez(45));         // ፵፭
// console.log(arabicToGeez(100));        // ፻      (Omit ፩ prefix rule)
// console.log(arabicToGeez(325));        // ፫፻፳፭
// console.log(arabicToGeez(10000));      // ፩፼
// console.log(arabicToGeez(1234567));    // ፩፻፳፫፼፵፭፻፷፯+



const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Geez symbols
const units = {
    1: "፩",
    2: "፪",
    3: "፫",
    4: "፬",
    5: "፭",
    6: "፮",
    7: "፯",
    8: "፰",
    9: "፱"
};

const tens = {
    10: "፲",
    20: "፳",
    30: "፴",
    40: "፵",
    50: "፶",
    60: "፷",
    70: "፸",
    80: "፹",
    90: "፺"
};

const geezValues = {
    '፩': 1,
    '፪': 2,
    '፫': 3,
    '፬': 4,
    '፭': 5,
    '፮': 6,
    '፯': 7,
    '፰': 8,
    '፱': 9,
    '፲': 10,
    '፳': 20,
    '፴': 30,
    '፵': 40,
    '፶': 50,
    '፷': 60,
    '፸': 70,
    '፹': 80,
    '፺': 90
};

// Convert numbers below 100
function convertBelow100(num) {
    let result = "";

    const ten = Math.floor(num / 10) * 10;
    const unit = num % 10;

    if (ten > 0) {
        result += tens[ten];
    }

    if (unit > 0) {
        result += units[unit];
    }

    return result;
}

// Convert numbers below 10,000
function convertBelow10000(num) {
    let result = "";

    const hundredsPart = Math.floor(num / 100);
    const remainder = num % 100;

    if (hundredsPart > 0) {
        if (hundredsPart === 1) {
            result += "፻";
        } else {
            result += convertBelow100(hundredsPart) + "፻";
        }
    }

    result += convertBelow100(remainder);

    return result;
}

// Arabic → Geez
function arabicToGeez(number) {

    if (number === 0) {
        return "0";
    }

    let groups = [];

    while (number > 0) {
        groups.unshift(number % 10000);
        number = Math.floor(number / 10000);
    }

    let result = "";

    for (let i = 0; i < groups.length; i++) {

        let group = groups[i];

        if (group === 0) continue;

        result += convertBelow10000(group);

        if (i < groups.length - 1) {
            result += "፼";
        }
    }

    return result;
}

// Geez → Arabic
function geezToArabic(geez) {

    let total = 0;
    let current = 0;

    for (let char of geez) {

        if (char === "፻") {

            if (current === 0) current = 1;

            total += current * 100;
            current = 0;

        } else if (char === "፼") {

            if (current === 0) current = 1;

            total += current * 10000;
            current = 0;

        } else {

            current += geezValues[char] || 0;
        }
    }

    total += current;

    return total;
}

// Check if input is Geez
function isGeez(str) {
    return /^[፩-፺፻፼]+$/.test(str);
}

// Main Program
rl.question("Enter an Arabic or Geez number: ", (input) => {

    input = input.trim();

    if (isGeez(input)) {

        console.log("Arabic Number:", geezToArabic(input));

    } else {

        const number = Number(input);

        if (isNaN(number) || number < 0) {
            console.log("Invalid input!");
        } else {
            console.log("Geez Number:", arabicToGeez(number));
        }
    }

    rl.close();
});