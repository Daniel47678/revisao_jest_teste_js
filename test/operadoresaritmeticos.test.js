
const {
    executarExercicioSoma,
    executarExercicioSubtracao,
    executarExercicioMultiplicacao,
    executarExercicioDivisao,
    executarExercicioResto,
    executarExercicioPotencia,
    executarExercicioRaiz,
    executarExercicioSomaComParametros,
    executarExercicioSubtracaoComParametros,
    executarExercicioMultiplicacaoComParametros,
    executarExercicioDivisaoComParametros
} = require('../js/operadoresaritmeticos');


describe('Operadores Aritméticos', () => {
    
    describe('Funções sem parâmetros', () => {
        test('exercicioSoma deve retornar "15 + 4 = 19"', () => {
            expect(executarExercicioSoma()).toBe('15 + 4 = 19');
        });

        test('exercicioSubtracao deve retornar "15 - 4 = 11"', () => {
            expect(executarExercicioSubtracao()).toBe('15 - 4 = 11');
        });

        test('exercicioMultiplicacao deve retornar "15 × 4 = 60"', () => {
            expect(executarExercicioMultiplicacao()).toBe('15 × 4 = 60');
        });

        test('exercicioDivisao deve retornar "15 ÷ 4 = 3.75"', () => {
            expect(executarExercicioDivisao()).toBe('15 ÷ 4 = 3.75');
        });

        test('exercicioResto deve retornar "Resto de 15 ÷ 4 = 3"', () => {
            expect(executarExercicioResto()).toBe('Resto de 15 ÷ 4 = 3');
        });

        test('exercicioPotencia deve retornar "15 ^ 4 = 50625"', () => {
            expect(executarExercicioPotencia()).toBe('15 ^ 4 = 50625');
        });

        test('exercicioRaiz deve retornar "√15 = 3.8730"', () => {
            expect(executarExercicioRaiz()).toBe('√15 = 3.8730');
        });
    });


    describe('Funções com parâmetros', () => {
        test('exercicioSomaComParametros deve somar dois números corretamente', () => {
            expect(executarExercicioSomaComParametros(10, 5)).toBe('10 + 5 = 15');
            expect(executarExercicioSomaComParametros(0, 0)).toBe('0 + 0 = 0');
            expect(executarExercicioSomaComParametros(-3, 7)).toBe('-3 + 7 = 4');
        });

        test('exercicioSubtracaoComParametros deve subtrair dois números corretamente', () => {
            expect(executarExercicioSubtracaoComParametros(20, 8)).toBe('20 - 8 = 12');
            expect(executarExercicioSubtracaoComParametros(5, 10)).toBe('5 - 10 = -5');
        });

        test('exercicioMultiplicacaoComParametros deve multiplicar dois números corretamente', () => {
            expect(executarExercicioMultiplicacaoComParametros(6, 7)).toBe('6 × 7 = 42');
            expect(executarExercicioMultiplicacaoComParametros(0, 100)).toBe('0 × 100 = 0');
        });

        test('exercicioDivisaoComParametros deve dividir dois números corretamente', () => {
            expect(executarExercicioDivisaoComParametros(10, 2)).toBe('10 ÷ 2 = 5.00');
            expect(executarExercicioDivisaoComParametros(7, 2)).toBe('7 ÷ 2 = 3.50');
        });
    });
});