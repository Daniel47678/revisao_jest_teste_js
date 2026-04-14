
const {
    executarExercicioWhile,
    executarExercicioDoWhile,
    executarExercicioFor,
    executarExercicioMap,
    executarExercicioForEach,
    executarExercicioWhileComParametros,
    executarExercicioDoWhileComParametros,
    executarExercicioForComParametros,
    executarExercicioMapComParametros,
    executarExercicioForEachComParametros
} = require('../js/lacoderepeticao');


describe('Laços de Repetição', () => {
    
    describe('Funções sem parâmetros', () => {
        test('exercicioWhile deve contar de 1 a 5', () => {
            expect(executarExercicioWhile()).toBe('Contagem: 1 2 3 4 5 ');
        });

        test('exercicioDoWhile deve contar de 1 a 5', () => {
            expect(executarExercicioDoWhile()).toBe('Contagem: 1 2 3 4 5 ');
        });

        test('exercicioFor deve somar números de 1 a 10', () => {
            expect(executarExercicioFor()).toBe('Soma dos números de 1 a 10: 55');
        });

        test('exercicioMap deve dobrar os valores do array', () => {
            expect(executarExercicioMap()).toBe('Array original: [1,2,3,4,5] Array dobrado: [2,4,6,8,10]');
        });

        test('exercicioForEach deve iterar sobre array de letras', () => {
            expect(executarExercicioForEach()).toBe('Elementos do array: A | B | C | D ');
        });
    });


    describe('Funções com parâmetros', () => {
        test('exercicioWhileComParametros deve contar até o limite', () => {
            expect(executarExercicioWhileComParametros(3)).toBe('Contagem até 3: 1 2 3 ');
            expect(executarExercicioWhileComParametros(1)).toBe('Contagem até 1: 1 ');
        });

        test('exercicioDoWhileComParametros deve contar até o limite', () => {
            expect(executarExercicioDoWhileComParametros(4)).toBe('Contagem até 4: 1 2 3 4 ');
            expect(executarExercicioDoWhileComParametros(2)).toBe('Contagem até 2: 1 2 ');
        });

        test('exercicioForComParametros deve somar números até o limite', () => {
            expect(executarExercicioForComParametros(5)).toBe('Soma dos números de 1 a 5: 15');
            expect(executarExercicioForComParametros(100)).toBe('Soma dos números de 1 a 100: 5050');
        });

        test('exercicioMapComParametros deve multiplicar elementos por fator', () => {
            expect(executarExercicioMapComParametros([1, 2, 3], 3)).toBe('Array original: [1,2,3] Array com cada elemento × 3: [3,6,9]');
            expect(executarExercicioMapComParametros([5, 10], 2)).toBe('Array original: [5,10] Array com cada elemento × 2: [10,20]');
        });

        test('exercicioMapComParametros deve funcionar com array vazio', () => {
            expect(executarExercicioMapComParametros([], 5)).toBe('Array original: [] Array com cada elemento × 5: []');
        });

        test('exercicioForEachComParametros deve iterar sobre qualquer array', () => {
            expect(executarExercicioForEachComParametros([1, 2, 3])).toBe('Elementos do array: 1 | 2 | 3 ');
            expect(executarExercicioForEachComParametros(['X', 'Y'])).toBe('Elementos do array: X | Y ');
        });

        test('exercicioForEachComParametros deve funcionar com array de um elemento', () => {
            expect(executarExercicioForEachComParametros([42])).toBe('Elementos do array: 42 ');
        });
    });
});