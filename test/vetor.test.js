
const {
    executarExercicioBuscaVetor,
    executarExercicioSomaVetor,
    executarExercicioBuscaVetorComParametros,
    executarExercicioSomaVetorComParametros
} = require('../js/vetor');


describe('Vetores', () => {
    
    describe('Funções sem parâmetros', () => {
        test('exercicioBuscaVetor deve encontrar número 7 no array', () => {
            expect(executarExercicioBuscaVetor()).toBe('Array: [3,7,1,9,4,2,8] Buscando número: 7 Número encontrado na posição 1!');
        });

        test('exercicioSomaVetor deve somar todos elementos do array', () => {
            expect(executarExercicioSomaVetor()).toBe('Array: [10,20,30,40,50] Soma dos elementos: 150');
        });
    });


    describe('Funções com parâmetros', () => {
        test('exercicioBuscaVetorComParametros deve buscar número no array', () => {
            const numeros = [1, 2, 3, 4, 5];
            expect(executarExercicioBuscaVetorComParametros(numeros, 3)).toBe('Array: [1,2,3,4,5] Buscando número: 3 Número encontrado na posição 2!');
            expect(executarExercicioBuscaVetorComParametros(numeros, 10)).toBe('Array: [1,2,3,4,5] Buscando número: 10 Número não encontrado!');
        });

        test('exercicioBuscaVetorComParametros deve funcionar com arrays vazios', () => {
            expect(executarExercicioBuscaVetorComParametros([], 5)).toBe('Array: [] Buscando número: 5 Número não encontrado!');
        });

        test('exercicioSomaVetorComParametros deve somar elementos do array', () => {
            expect(executarExercicioSomaVetorComParametros([1, 2, 3, 4, 5])).toBe('Array: [1,2,3,4,5] Soma dos elementos: 15');
            expect(executarExercicioSomaVetorComParametros([100, 200, 300])).toBe('Array: [100,200,300] Soma dos elementos: 600');
            expect(executarExercicioSomaVetorComParametros([])).toBe('Array: [] Soma dos elementos: 0');
        });
    });
});