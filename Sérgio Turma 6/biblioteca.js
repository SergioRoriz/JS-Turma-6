const prompt = require(`prompt-sync`)({sigint: true});

let opcao = "1";

let biblio = [];

console.clear();

menu();

function menu() {
    while (opcao != "5") {
        console.log("\n===================================");
        console.log("Escolha o número da opção desejada:");
        console.log("1 - Incluir Título;");
        console.log("2 - Pesquisar Título;");
        console.log("3 - Excluir Título;");
        console.log("4 - Mostrar todos os Títulos;");
        console.log("5 - SAIR.");
    
        opcao = prompt("Informe o número da opção: ");

        if (opcao == "1") {
            incluir();
        } else if (opcao == "2") {
            pesquisar();
        } else if (opcao == "3") {
            excluir();
        } else if (opcao == "4") {
            mostrar();
        }

    }
}

function incluir() {
    biblio.push(prompt("Informe o Título do Livro a ser incluído: ").trim().toUpperCase());
    console.log("\nTítulo incluído!\n");
}

function pesquisar() {
    let pesquisa = prompt("Informe o Título a ser pesquisado: ").trim();
    indice = biblio.indexOf(pesquisa.toUpperCase());
    if (indice == -1) {
        console.log(`\nO Título \"${pesquisa}\" não foi encontrado!\n`);
    } else {
        console.log(biblio[indice]);
    }
}

function excluir() {
    let pesquisa = prompt("Informe o Título a ser excluído: ").trim();
    indice = biblio.indexOf(pesquisa.toUpperCase());
    if (indice == -1) {
        console.log(`\nO Título \"${pesquisa}\" não foi encontrado!\n`);
    } else {
        biblio.splice(indice, 1);
        console.log(`\nTítulo \"${pesquisa}\" excluído!\n`);
    }
}

function mostrar() {
    console.log(`\n${biblio}\n`);
}