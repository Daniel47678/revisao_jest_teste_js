
function exercicioIfSimples() {
    let numero = 10;
    let resultado = `Número: ${numero}`;
    
    if (numero > 0) {
        resultado += " O número é positivo!";
    }
    
    return resultado;
}

function exercicioIfSimplesComParametros(numero) {
    let resultado = `Número: ${numero}`;
    
    if (numero > 0) {
        resultado += " O número é positivo!";
    } else if (numero < 0) {
        resultado += " O número é negativo!";
    } else {
        resultado += " O número é zero!";
    }
    
    return resultado;
}

function exercicioIfComposto() {
    let numero = 67;
    let resultado = `Número: ${numero}`;
    
    if (numero % 2 === 0) {
        resultado += " O número é par!";
    } else {
        resultado += " O número é ímpar!";
    }
    
    return resultado;
}

function exercicioIfCompostoComParametros(numero) {
    let resultado = `Número: ${numero}`;
    
    if (numero % 2 === 0) {
        resultado += " O número é par!";
    } else {
        resultado += " O número é ímpar!";
    }
    
    return resultado;
}

function exercicioTernario() {
    let idade = 18;
    let podeVotar = idade >= 16 ? "pode votar" : "não pode votar";
    
    return `Idade: ${idade} anos Status: ${podeVotar}`;
}

function exercicioTernarioComParametros(idade) {
    let podeVotar = idade >= 16 ? "pode votar" : "não pode votar";
    return `Idade: ${idade} anos Status: ${podeVotar}`;
}

function exercicioIfBasico() {
    let nota = 8.5;
    let classificacao = "";
    
    if (nota >= 0 && nota < 5) {
        classificacao = "Ruim";
    } else if (nota >= 5 && nota < 7) {
        classificacao = "Regular";
    } else if (nota >= 7 && nota < 9) {
        classificacao = "Bom";
    } else if (nota >= 9 && nota <= 10) {
        classificacao = "Excelente";
    } else {
        classificacao = "Nota inválida";
    }
    
    return `Nota: ${nota} Classificação: ${classificacao}`;
}

function exercicioIfBasicoComParametros(nota) {
    let classificacao = "";
    
    if (nota >= 0 && nota < 5) {
        classificacao = "Ruim";
    } else if (nota >= 5 && nota < 7) {
        classificacao = "Regular";
    } else if (nota >= 7 && nota < 9) {
        classificacao = "Bom";
    } else if (nota >= 9 && nota <= 10) {
        classificacao = "Excelente";
    } else {
        classificacao = "Nota inválida";
    }
    
    return `Nota: ${nota} Classificação: ${classificacao}`;
}

module.exports = {
    executarExercicioIfSimples: exercicioIfSimples,
    executarExercicioIfComposto: exercicioIfComposto,
    executarExercicioTernario: exercicioTernario,
    executarExercicioIfBasico: exercicioIfBasico,
    executarExercicioIfSimplesComParametros: exercicioIfSimplesComParametros,
    executarExercicioIfCompostoComParametros: exercicioIfCompostoComParametros,
    executarExercicioTernarioComParametros: exercicioTernarioComParametros,
    executarExercicioIfBasicoComParametros: exercicioIfBasicoComParametros
};

if (require.main === module) {
    console.log("=== EXERCÍCIOS: ESTRUTURAS CONDICIONAIS ===");
    console.log(exercicioIfSimples());
    console.log(exercicioIfComposto());
    console.log(exercicioTernario());
    console.log(exercicioIfBasico());
}
