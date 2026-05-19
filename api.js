let pizza = [
    {imagem: "https://cdn.dummyjson.com/recipe-images/1.webp",
    id: "1", 
    nome: "Nome da receita: Pizza Margherita Clássica",
    ingredientes: "Ingredientes: Massa de pizza, molho de tomate, mussarela fresca, folhas de manjericão fresco, azeite, sal e pimenta a gosto",
    instrucoes: "Instruções: Preaqueça o forno a 245°C (475°F), abra a massa de pizza e espalhe o molho de tomate uniformemente, cubra com fatias de mussarela fresca e folhas de manjericão fresco. Regue com azeite e tempere com sal e pimenta, asse em forno preaquecido por 12 a 15 minutos ou até que a massa doure, corte em fatias e sirva quente.",
    culinaria: "Tipo de culinária: Italiana"
  }]

  function buscarReceita() {
    let receitaDigitada = document.getElementById("idOuNome").value;
    let receitaEncontrada = pizza.find( u => u.id == receitaDigitada);
    if (receitaEncontrada) {
        document.getElementById("nome").innerText = receitaEncontrada.nome;
        document.getElementById("ingredientes").innerText = receitaEncontrada.ingredientes;
        document.getElementById("instrucoes").innerText = receitaEncontrada.instrucoes;
        document.getElementById("culinaria").innerText = receitaEncontrada.culinaria;
    } else {
        document.getElementById("nome").innerText = "Receita não encontrada";
        document.getElementById("ingredientes").innerText = "";
        document.getElementById("instrucoes").innerText = "";
        document.getElementById("culinaria").innerText = "";
    }
}