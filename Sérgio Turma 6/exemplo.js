const entrada = require("prompt-sync")({sigint: true});

let idade = entrada("Qual é a sua idade? ");

if (idade <= 12) {
    console.log("Você é criança!");
} else if (idade <= 18) {
    console.log("Você é adolescente!");
} else {
    console.log("Você é adulto!");
}
