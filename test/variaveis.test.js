
const {
    executarExercicioLet,
    executarExercicioConst,
    executarExercicioVar,
    executarExercicioLetComParametros,
    executarExercicioConstComParametros,
    executarExercicioVarComParametros
} = require('../js/variaveis');


describe('Variáveis', () => {
    
    describe('Funções sem parâmetros', () => {
        test('exercicioLet deve calcular ano de nascimento corretamente', () => {
            expect(executarExercicioLet()).toBe('Idade: 25 anos Ano de nascimento: 2001');
        });

        test('exercicioConst deve calcular área do círculo corretamente', () => {
            expect(executarExercicioConst()).toBe('PI: 3.14159 Raio: 5 Área do círculo: 78.54');
        });

        test('exercicioVar deve demonstrar redeclaração de var', () => {
            const resultado = executarExercicioVar();
            expect(resultado).toContain('Primeira declaração: João');
            expect(resultado).toContain('Redeclarada: Maria');
            expect(resultado).toContain('Dentro do bloco: Pedro');
            expect(resultado).toContain('Fora do bloco: Pedro');
        });
    });


    describe('Funções com parâmetros', () => {
        test('exercicioLetComParametros deve calcular ano de nascimento', () => {
            expect(executarExercicioLetComParametros(30, 2026)).toBe('Idade: 30 anos Ano de nascimento: 1996');
            expect(executarExercicioLetComParametros(18, 2025)).toBe('Idade: 18 anos Ano de nascimento: 2007');
        });

        test('exercicioConstComParametros deve calcular área do círculo', () => {
            expect(executarExercicioConstComParametros(3)).toBe('PI: 3.14159 Raio: 3 Área do círculo: 28.27');
            expect(executarExercicioConstComParametros(10)).toBe('PI: 3.14159 Raio: 10 Área do círculo: 314.16');
        });

        test('exercicioVarComParametros deve usar nome inicial fornecido', () => {
            const resultado = executarExercicioVarComParametros('Carlos');
            expect(resultado).toContain('Primeira declaração: Carlos');
            expect(resultado).toContain('Redeclarada: Maria');
        });
    });
});