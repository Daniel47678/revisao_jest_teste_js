
const {
    executarExercicioSwitch,
    executarExercicioSwitchComParametros
} = require('../js/swicth');


describe('Switch', () => {
    
    describe('Funções sem parâmetros', () => {
        test('exercicioSwitch deve retornar "Número: 3 Dia da semana: Terça-feira"', () => {
            expect(executarExercicioSwitch()).toBe('Número: 3 Dia da semana: Terça-feira');
        });
    });


    describe('Funções com parâmetros', () => {
        test('exercicioSwitchComParametros deve retornar o dia correto para cada número', () => {
            expect(executarExercicioSwitchComParametros(1)).toBe('Número: 1 Dia da semana: Domingo');
            expect(executarExercicioSwitchComParametros(2)).toBe('Número: 2 Dia da semana: Segunda-feira');
            expect(executarExercicioSwitchComParametros(3)).toBe('Número: 3 Dia da semana: Terça-feira');
            expect(executarExercicioSwitchComParametros(4)).toBe('Número: 4 Dia da semana: Quarta-feira');
            expect(executarExercicioSwitchComParametros(5)).toBe('Número: 5 Dia da semana: Quinta-feira');
            expect(executarExercicioSwitchComParametros(6)).toBe('Número: 6 Dia da semana: Sexta-feira');
            expect(executarExercicioSwitchComParametros(7)).toBe('Número: 7 Dia da semana: Sábado');
            expect(executarExercicioSwitchComParametros(8)).toBe('Número: 8 Dia da semana: Dia inválido');
            expect(executarExercicioSwitchComParametros(0)).toBe('Número: 0 Dia da semana: Dia inválido');
        });
    });
});