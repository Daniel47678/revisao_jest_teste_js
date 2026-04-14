
function exercicioWhile() {
    let i = 1;
    let resultado = "Contagem: ";
    
    while (i <= 5) {
        resultado += i + " ";
        i++;
    }
    
    return resultado;
}

function exercicioWhileComParametros(limite) {
    let i = 1;
    let resultado = `Contagem até ${limite}: `;
    
    while (i <= limite) {
        resultado += i + " ";
        i++;
    }
    
    return resultado;
}

function exercicioDoWhile() {
    let i = 1;
    let resultado = "Contagem: ";
    
    do {
        resultado += i + " ";
        i++;
    } while (i <= 5);
    
    return resultado;
}

function exercicioDoWhileComParametros(limite) {
    let i = 1;
    let resultado = `Contagem até ${limite}: `;
    
    do {
        resultado += i + " ";
        i++;
    } while (i <= limite);
    
    return resultado;
}

function exercicioFor() {
    let soma = 0;
    
    for (let i = 1; i <= 10; i++) {
        soma += i;
    }
    
    return `Soma dos números de 1 a 10: ${soma}`;
}

function exercicioForComParametros(limite) {
    let soma = 0;
    
    for (let i = 1; i <= limite; i++) {
        soma += i;
    }
    
    return `Soma dos números de 1 a ${limite}: ${soma}`;
}

function exercicioMap() {
    let numeros = [1, 2, 3, 4, 5];
    let dobrados = numeros.map(num => num * 2);
    
    return `Array original: [${numeros}] Array dobrado: [${dobrados}]`;
}

function exercicioMapComParametros(numeros, multiplicador) {
    let transformados = numeros.map(num => num * multiplicador);
    
    return `Array original: [${numeros}] Array com cada elemento × ${multiplicador}: [${transformados}]`;
}

function exercicioForEach() {
    let letras = ['A', 'B', 'C', 'D'];
    let resultado = "Elementos do array: ";
    
    letras.forEach((letra, index) => {
        resultado += `${letra} `;
        if (index < letras.length - 1) resultado += "| ";
    });
    
    return resultado;
}

function exercicioForEachComParametros(elementos) {
    let resultado = "Elementos do array: ";
    
    elementos.forEach((elemento, index) => {
        resultado += `${elemento} `;
        if (index < elementos.length - 1) resultado += "| ";
    });
    
    return resultado;
}

module.exports = {
    executarExercicioWhile: exercicioWhile,
    executarExercicioDoWhile: exercicioDoWhile,
    executarExercicioFor: exercicioFor,
    executarExercicioMap: exercicioMap,
    executarExercicioForEach: exercicioForEach,
    executarExercicioWhileComParametros: exercicioWhileComParametros,
    executarExercicioDoWhileComParametros: exercicioDoWhileComParametros,
    executarExercicioForComParametros: exercicioForComParametros,
    executarExercicioMapComParametros: exercicioMapComParametros,
    executarExercicioForEachComParametros: exercicioForEachComParametros
};

if (require.main === module) {
    console.log("=== EXERCÍCIOS: LAÇOS DE REPETIÇÃO ===");
    console.log(exercicioWhile());
    console.log(exercicioDoWhile());
    console.log(exercicioFor());
    console.log(exercicioMap());
    console.log(exercicioForEach());
}