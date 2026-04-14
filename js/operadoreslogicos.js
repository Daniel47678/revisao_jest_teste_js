
function exercicioAnd() {
    let a = 15, b = 4;
    let condicao1 = a > b;
    let condicao2 = a < 20;
    let resultado = condicao1 && condicao2;
    
    return `${a} > ${b} (${condicao1}) E ${a} < 20 (${condicao2}) = ${resultado}`;
}

function exercicioAndComParametros(a, b, limite) {
    let condicao1 = a > b;
    let condicao2 = a < limite;
    let resultado = condicao1 && condicao2;
    
    return `${a} > ${b} (${condicao1}) E ${a} < ${limite} (${condicao2}) = ${resultado}`;
}

function exercicioOr() {
    let a = 15, b = 4;
    let condicao1 = a < b;
    let condicao2 = a > 10;
    let resultado = condicao1 || condicao2;
    
    return `${a} < ${b} (${condicao1}) OU ${a} > 10 (${condicao2}) = ${resultado}`;
}

function exercicioOrComParametros(a, b, limite) {
    let condicao1 = a < b;
    let condicao2 = a > limite;
    let resultado = condicao1 || condicao2;
    
    return `${a} < ${b} (${condicao1}) OU ${a} > ${limite} (${condicao2}) = ${resultado}`;
}

function exercicioNot() {
    let a = 15, b = 10;
    let igualdade = a == b;
    let resultado = !igualdade;
    
    return `${a} == ${b} (${igualdade}) !(${a} == ${b}) = ${resultado}`;
}

function exercicioNotComParametros(a, b) {
    let igualdade = a == b;
    let resultado = !igualdade;
    
    return `${a} == ${b} (${igualdade}) !(${a} == ${b}) = ${resultado}`;
}

module.exports = {
    executarExercicioAnd: exercicioAnd,
    executarExercicioOr: exercicioOr,
    executarExercicioNot: exercicioNot,
    executarExercicioAndComParametros: exercicioAndComParametros,
    executarExercicioOrComParametros: exercicioOrComParametros,
    executarExercicioNotComParametros: exercicioNotComParametros
};

if (require.main === module) {
    console.log("=== EXERCÍCIOS: OPERADORES LÓGICOS ===");
    console.log(exercicioAnd());
    console.log(exercicioOr());
    console.log(exercicioNot());
}