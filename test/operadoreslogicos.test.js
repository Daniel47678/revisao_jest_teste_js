
const {
    executarExercicioAnd,
    executarExercicioOr,
    executarExercicioNot,
    executarExercicioAndComParametros,
    executarExercicioOrComParametros,
    executarExercicioNotComParametros
} = require('../js/operadoreslogicos');


describe('Operadores Lógicos', () => {
    describe('Funções sem parâmetros', () => {
        test('exercicioAnd deve retornar resultado correto do AND', () => {
            expect(executarExercicioAnd()).toBe('15 > 4 (true) E 15 < 20 (true) = true');
        });

        test('exercicioOr deve retornar resultado correto do OR', () => {
            expect(executarExercicioOr()).toBe('15 < 4 (false) OU 15 > 10 (true) = true');
        });

        test('exercicioNot deve retornar resultado correto do NOT', () => {
            expect(executarExercicioNot()).toBe('15 == 10 (false) !(15 == 10) = true');
        });
    });


    describe('Funções com parâmetros', () => {
        test('exercicioAndComParametros deve avaliar AND corretamente', () => {
            expect(executarExercicioAndComParametros(10, 5, 20)).toBe('10 > 5 (true) E 10 < 20 (true) = true');
            expect(executarExercicioAndComParametros(5, 10, 20)).toBe('5 > 10 (false) E 5 < 20 (true) = false');
            expect(executarExercicioAndComParametros(25, 5, 20)).toBe('25 > 5 (true) E 25 < 20 (false) = false');
        });

        test('exercicioOrComParametros deve avaliar OR corretamente', () => {
            expect(executarExercicioOrComParametros(5, 10, 20)).toBe('5 < 10 (true) OU 5 > 20 (false) = true');
            expect(executarExercicioOrComParametros(15, 10, 20)).toBe('15 < 10 (false) OU 15 > 20 (false) = false');
            expect(executarExercicioOrComParametros(25, 10, 20)).toBe('25 < 10 (false) OU 25 > 20 (true) = true');
        });

        test('exercicioNotComParametros deve avaliar NOT corretamente', () => {
            expect(executarExercicioNotComParametros(10, 10)).toBe('10 == 10 (true) !(10 == 10) = false');
            expect(executarExercicioNotComParametros(5, 10)).toBe('5 == 10 (false) !(5 == 10) = true');
        });
    });
});