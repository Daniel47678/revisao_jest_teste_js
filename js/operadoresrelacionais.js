
function exercicioMaior() {
    let a = 15, b = 4;
    let resultado = a > b;
    
    return `${a} > ${b} = ${resultado}`;
}

function exercicioMaiorComParametros(a, b) {
    let resultado = a > b;
    return `${a} > ${b} = ${resultado}`;
}

function exercicioMenor() {
    let a = 15, b = 4;
    let resultado = a < b;
    
    return `${a} < ${b} = ${resultado}`;
}

function exercicioMenorComParametros(a, b) {
    let resultado = a < b;
    return `${a} < ${b} = ${resultado}`;
}

function exercicioMaiorIgual() {
    let a = 15, b = 10;
    let resultado = a >= b;
    
    return `${a} >= ${b} = ${resultado}`;
}

function exercicioMaiorIgualComParametros(a, b) {
    let resultado = a >= b;
    return `${a} >= ${b} = ${resultado}`;
}

function exercicioMenorIgual() {
    let a = 15, b = 10;
    let resultado = a <= b;
    
    return `${a} <= ${b} = ${resultado}`;
}

function exercicioMenorIgualComParametros(a, b) {
    let resultado = a <= b;
    return `${a} <= ${b} = ${resultado}`;
}

function exercicioIgual() {
    let a = 15, b = 15;
    let resultado = a == b;
    
    return `${a} == ${b} = ${resultado}`;
}

function exercicioIgualComParametros(a, b) {
    let resultado = a == b;
    return `${a} == ${b} = ${resultado}`;
}

function exercicioDiferente() {
    let a = 15, b = 4;
    let resultado = a != b;
    
    return `${a} != ${b} = ${resultado}`;
}

function exercicioDiferenteComParametros(a, b) {
    let resultado = a != b;
    return `${a} != ${b} = ${resultado}`;
}

module.exports = {
    executarExercicioMaior: exercicioMaior,
    executarExercicioMenor: exercicioMenor,
    executarExercicioMaiorIgual: exercicioMaiorIgual,
    executarExercicioMenorIgual: exercicioMenorIgual,
    executarExercicioIgual: exercicioIgual,
    executarExercicioDiferente: exercicioDiferente,
    executarExercicioMaiorComParametros: exercicioMaiorComParametros,
    executarExercicioMenorComParametros: exercicioMenorComParametros,
    executarExercicioMaiorIgualComParametros: exercicioMaiorIgualComParametros,
    executarExercicioMenorIgualComParametros: exercicioMenorIgualComParametros,
    executarExercicioIgualComParametros: exercicioIgualComParametros,
    executarExercicioDiferenteComParametros: exercicioDiferenteComParametros
};

if (require.main === module) {
    console.log("=== EXERCÍCIOS: OPERADORES RELACIONAIS ===");
    console.log(exercicioMaior());
    console.log(exercicioMenor());
    console.log(exercicioMaiorIgual());
    console.log(exercicioMenorIgual());
    console.log(exercicioIgual());
    console.log(exercicioDiferente());
}