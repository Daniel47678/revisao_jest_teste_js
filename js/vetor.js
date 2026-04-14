
function exercicioBuscaVetor() {
    let numeros = [3, 7, 1, 9, 4, 2, 8];
    let busca = 7;
    let encontrado = false;
    let posicao = -1;
    
    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] === busca) {
            encontrado = true;
            posicao = i;
            break;
        }
    }
    
    let resultado = `Array: [${numeros}] Buscando número: ${busca} `;
    
    if (encontrado) {
        resultado += `Número encontrado na posição ${posicao}!`;
    } else {
        resultado += "Número não encontrado!";
    }
    
    return resultado;
}

function exercicioBuscaVetorComParametros(numeros, busca) {
    let encontrado = false;
    let posicao = -1;
    
    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] === busca) {
            encontrado = true;
            posicao = i;
            break;
        }
    }
    
    let resultado = `Array: [${numeros}] Buscando número: ${busca} `;
    
    if (encontrado) {
        resultado += `Número encontrado na posição ${posicao}!`;
    } else {
        resultado += "Número não encontrado!";
    }
    
    return resultado;
}

function exercicioSomaVetor() {
    let numeros = [10, 20, 30, 40, 50];
    let soma = 0;
    
    for (let i = 0; i < numeros.length; i++) {
        soma += numeros[i];
    }
    
    return `Array: [${numeros}] Soma dos elementos: ${soma}`;
}

function exercicioSomaVetorComParametros(numeros) {
    let soma = 0;
    
    for (let i = 0; i < numeros.length; i++) {
        soma += numeros[i];
    }
    
    return `Array: [${numeros}] Soma dos elementos: ${soma}`;
}

module.exports = {
    executarExercicioBuscaVetor: exercicioBuscaVetor,
    executarExercicioSomaVetor: exercicioSomaVetor,
    executarExercicioBuscaVetorComParametros: exercicioBuscaVetorComParametros,
    executarExercicioSomaVetorComParametros: exercicioSomaVetorComParametros
};

if (require.main === module) {
    console.log("=== EXERCÍCIOS: VETORES ===");
    console.log(exercicioBuscaVetor());
    console.log(exercicioSomaVetor());
}