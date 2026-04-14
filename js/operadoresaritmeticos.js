
function exercicioSoma() {
    let a = 15, b = 4;
    let resultado = a + b;
    
    return `${a} + ${b} = ${resultado}`;
}

function exercicioSomaComParametros(a, b) {
    let resultado = a + b;
    return `${a} + ${b} = ${resultado}`;
}

function exercicioSubtracao() {
    let a = 15, b = 4;
    let resultado = a - b;
    
    return `${a} - ${b} = ${resultado}`;
}

function exercicioSubtracaoComParametros(a, b) {
    let resultado = a - b;
    return `${a} - ${b} = ${resultado}`;
}

function exercicioMultiplicacao() {
    let a = 15, b = 4;
    let resultado = a * b;
    
    return `${a} × ${b} = ${resultado}`;
}

function exercicioMultiplicacaoComParametros(a, b) {
    let resultado = a * b;
    return `${a} × ${b} = ${resultado}`;
}

function exercicioDivisao() {
    let a = 15, b = 4;
    let resultado = a / b;
    
    return `${a} ÷ ${b} = ${resultado.toFixed(2)}`;
}

function exercicioDivisaoComParametros(a, b) {
    let resultado = a / b;
    return `${a} ÷ ${b} = ${resultado.toFixed(2)}`;
}

function exercicioResto() {
    let a = 15, b = 4;
    let resultado = a % b;
    
    return `Resto de ${a} ÷ ${b} = ${resultado}`;
}

function exercicioPotencia() {
    let a = 15, b = 4;
    let resultado = Math.pow(a, b);
    
    return `${a} ^ ${b} = ${resultado}`;
}

function exercicioRaiz() {
    let a = 15;
    let resultado = Math.sqrt(a);
    
    return `√${a} = ${resultado.toFixed(4)}`;
}

module.exports = {
    executarExercicioSoma: exercicioSoma,
    executarExercicioSubtracao: exercicioSubtracao,
    executarExercicioMultiplicacao: exercicioMultiplicacao,
    executarExercicioDivisao: exercicioDivisao,
    executarExercicioResto: exercicioResto,
    executarExercicioPotencia: exercicioPotencia,
    executarExercicioRaiz: exercicioRaiz,
    executarExercicioSomaComParametros: exercicioSomaComParametros,
    executarExercicioSubtracaoComParametros: exercicioSubtracaoComParametros,
    executarExercicioMultiplicacaoComParametros: exercicioMultiplicacaoComParametros,
    executarExercicioDivisaoComParametros: exercicioDivisaoComParametros
};

if (require.main === module) {
    console.log("=== EXERCÍCIOS: OPERADORES ARITMÉTICOS ===");
    console.log(exercicioSoma());
    console.log(exercicioSubtracao());
    console.log(exercicioMultiplicacao());
    console.log(exercicioDivisao());
    console.log(exercicioResto());
    console.log(exercicioPotencia());
    console.log(exercicioRaiz());
}