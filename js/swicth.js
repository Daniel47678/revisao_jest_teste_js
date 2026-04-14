
function exercicioSwitch() {
    let dia = 3;
    let nomeDia = "";
    
    switch(dia) {
        case 1:
            nomeDia = "Domingo";
            break;
        case 2:
            nomeDia = "Segunda-feira";
            break;
        case 3:
            nomeDia = "Terça-feira";
            break;
        case 4:
            nomeDia = "Quarta-feira";
            break;
        case 5:
            nomeDia = "Quinta-feira";
            break;
        case 6:
            nomeDia = "Sexta-feira";
            break;
        case 7:
            nomeDia = "Sábado";
            break;
        default:
            nomeDia = "Dia inválido";
    }
    
    return `Número: ${dia} Dia da semana: ${nomeDia}`;
}

function exercicioSwitchComParametros(dia) {
    let nomeDia = "";
    
    switch(dia) {
        case 1:
            nomeDia = "Domingo";
            break;
        case 2:
            nomeDia = "Segunda-feira";
            break;
        case 3:
            nomeDia = "Terça-feira";
            break;
        case 4:
            nomeDia = "Quarta-feira";
            break;
        case 5:
            nomeDia = "Quinta-feira";
            break;
        case 6:
            nomeDia = "Sexta-feira";
            break;
        case 7:
            nomeDia = "Sábado";
            break;
        default:
            nomeDia = "Dia inválido";
    }
    
    return `Número: ${dia} Dia da semana: ${nomeDia}`;
}

module.exports = {
    executarExercicioSwitch: exercicioSwitch,
    executarExercicioSwitchComParametros: exercicioSwitchComParametros
};

if (require.main === module) {
    console.log("=== EXERCÍCIOS: SWITCH ===");
    console.log(exercicioSwitch());
}