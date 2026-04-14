
const {
    executarExercicioMaior,
    executarExercicioMenor,
    executarExercicioMaiorIgual,
    executarExercicioMenorIgual,
    executarExercicioIgual,
    executarExercicioDiferente,
    executarExercicioMaiorComParametros,
    executarExercicioMenorComParametros,
    executarExercicioMaiorIgualComParametros,
    executarExercicioMenorIgualComParametros,
    executarExercicioIgualComParametros,
    executarExercicioDiferenteComParametros
} = require('../js/operadoresrelacionais');


describe('Operadores Relacionais', () => {
    
    describe('Funções sem parâmetros', () => {
        test('exercicioMaior deve retornar "15 > 4 = true"', () => {
            expect(executarExercicioMaior()).toBe('15 > 4 = true');
        });

        test('exercicioMenor deve retornar "15 < 4 = false"', () => {
            expect(executarExercicioMenor()).toBe('15 < 4 = false');
        });

        test('exercicioMaiorIgual deve retornar "15 >= 10 = true"', () => {
            expect(executarExercicioMaiorIgual()).toBe('15 >= 10 = true');
        });

        test('exercicioMenorIgual deve retornar "15 <= 10 = false"', () => {
            expect(executarExercicioMenorIgual()).toBe('15 <= 10 = false');
        });

        test('exercicioIgual deve retornar "15 == 15 = true"', () => {
            expect(executarExercicioIgual()).toBe('15 == 15 = true');
        });

        test('exercicioDiferente deve retornar "15 != 4 = true"', () => {
            expect(executarExercicioDiferente()).toBe('15 != 4 = true');
        });
    });


    describe('Funções com parâmetros', () => {
        test('exercicioMaiorComParametros deve comparar se a > b', () => {
            expect(executarExercicioMaiorComParametros(10, 5)).toBe('10 > 5 = true');
            expect(executarExercicioMaiorComParametros(3, 7)).toBe('3 > 7 = false');
        });

        test('exercicioMenorComParametros deve comparar se a < b', () => {
            expect(executarExercicioMenorComParametros(3, 7)).toBe('3 < 7 = true');
            expect(executarExercicioMenorComParametros(10, 5)).toBe('10 < 5 = false');
        });

        test('exercicioMaiorIgualComParametros deve comparar se a >= b', () => {
            expect(executarExercicioMaiorIgualComParametros(10, 10)).toBe('10 >= 10 = true');
            expect(executarExercicioMaiorIgualComParametros(8, 10)).toBe('8 >= 10 = false');
        });

        test('exercicioMenorIgualComParametros deve comparar se a <= b', () => {
            expect(executarExercicioMenorIgualComParametros(5, 10)).toBe('5 <= 10 = true');
            expect(executarExercicioMenorIgualComParametros(15, 10)).toBe('15 <= 10 = false');
        });

        test('exercicioIgualComParametros deve comparar se a == b', () => {
            expect(executarExercicioIgualComParametros(5, 5)).toBe('5 == 5 = true');
            expect(executarExercicioIgualComParametros(5, 3)).toBe('5 == 3 = false');
        });

        test('exercicioDiferenteComParametros deve comparar se a != b', () => {
            expect(executarExercicioDiferenteComParametros(5, 3)).toBe('5 != 3 = true');
            expect(executarExercicioDiferenteComParametros(5, 5)).toBe('5 != 5 = false');
        });
    });
});