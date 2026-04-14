
function exercicioLet() {
    let idade = 25;
    let anoAtual = 2026;
    let anoNascimento = anoAtual - idade;
    
    const resultado = `Idade: ${idade} anos Ano de nascimento: ${anoNascimento}`;
    return resultado;
}

function exercicioLetComParametros(idade, anoAtual) {
    let anoNascimento = anoAtual - idade;
    const resultado = `Idade: ${idade} anos Ano de nascimento: ${anoNascimento}`;
    return resultado;
}

function exercicioConst() {
    const PI = 3.14159;
    let raio = 5;
    let area = PI * raio * raio;
    
    const resultado = `PI: ${PI} Raio: ${raio} Área do círculo: ${area.toFixed(2)}`;
    return resultado;
}

function exercicioConstComParametros(raio) {
    const PI = 3.14159;
    let area = PI * raio * raio;
    
    const resultado = `PI: ${PI} Raio: ${raio} Área do círculo: ${area.toFixed(2)}`;
    return resultado;
}

function exercicioVar() {
    var nome = "João";
    let resultado = `Primeira declaração: ${nome} `;
    
    var nome = "Maria"; 
    resultado += `Redeclarada: ${nome} `;
    
    if (true) {
        var nome = "Pedro"; 
        resultado += `Dentro do bloco: ${nome} `;
    }
    
    resultado += `Fora do bloco: ${nome}`;
    return resultado;
}

function exercicioVarComParametros(nomeInicial) {
    var nome = nomeInicial;
    let resultado = `Primeira declaração: ${nome} `;
    
    var nome = "Maria"; 
    resultado += `Redeclarada: ${nome} `;
    
    if (true) {
        var nome = "Pedro"; 
        resultado += `Dentro do bloco: ${nome} `;
    }
    
    resultado += `Fora do bloco: ${nome}`;
    return resultado;
}

module.exports = {
    executarExercicioLet: exercicioLet,
    executarExercicioConst: exercicioConst,
    executarExercicioVar: exercicioVar,
    executarExercicioLetComParametros: exercicioLetComParametros,
    executarExercicioConstComParametros: exercicioConstComParametros,
    executarExercicioVarComParametros: exercicioVarComParametros
};

if (require.main === module) {
    console.log("=== EXERCÍCIOS: VARIÁVEIS ===");
    console.log(exercicioLet());
    console.log(exercicioConst());
    console.log(exercicioVar());
}