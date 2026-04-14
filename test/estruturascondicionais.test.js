
const {
    executarExercicioIfSimples,
    executarExercicioIfComposto,
    executarExercicioTernario,
    executarExercicioIfBasico,
    executarExercicioIfSimplesComParametros,
    executarExercicioIfCompostoComParametros,
    executarExercicioTernarioComParametros,
    executarExercicioIfBasicoComParametros
} = require('../js/estruturascondicionais');


describe('Estruturas Condicionais', () => {

    describe('Funções sem parâmetros', () => {
        test('exercicioIfSimples deve dizer que 10 é positivo', () => {
            expect(executarExercicioIfSimples()).toBe('Número: 10 O número é positivo!');
        });

        test('exercicioIfComposto deve dizer que 67 é ímpar', () => {
            expect(executarExercicioIfComposto()).toBe('Número: 67 O número é ímpar!');
        });

        test('exercicioTernario deve dizer que 18 pode votar', () => {
            expect(executarExercicioTernario()).toBe('Idade: 18 anos Status: pode votar');
        });

        test('exercicioIfBasico deve classificar nota 8.5 como Bom', () => {
            expect(executarExercicioIfBasico()).toBe('Nota: 8.5 Classificação: Bom');
        });
    });


    describe('Funções com parâmetros', () => {
        test('exercicioIfSimplesComParametros deve classificar números corretamente', () => {
            expect(executarExercicioIfSimplesComParametros(10)).toBe('Número: 10 O número é positivo!');
            expect(executarExercicioIfSimplesComParametros(-5)).toBe('Número: -5 O número é negativo!');
            expect(executarExercicioIfSimplesComParametros(0)).toBe('Número: 0 O número é zero!');
        });

        test('exercicioIfCompostoComParametros deve verificar par/ímpar', () => {
            expect(executarExercicioIfCompostoComParametros(4)).toBe('Número: 4 O número é par!');
            expect(executarExercicioIfCompostoComParametros(7)).toBe('Número: 7 O número é ímpar!');
        });

        test('exercicioTernarioComParametros deve verificar direito a voto', () => {
            expect(executarExercicioTernarioComParametros(18)).toBe('Idade: 18 anos Status: pode votar');
            expect(executarExercicioTernarioComParametros(15)).toBe('Idade: 15 anos Status: não pode votar');
            expect(executarExercicioTernarioComParametros(16)).toBe('Idade: 16 anos Status: pode votar');
        });

        test('exercicioIfBasicoComParametros deve classificar notas corretamente', () => {
            expect(executarExercicioIfBasicoComParametros(3)).toBe('Nota: 3 Classificação: Ruim');
            expect(executarExercicioIfBasicoComParametros(6)).toBe('Nota: 6 Classificação: Regular');
            expect(executarExercicioIfBasicoComParametros(8)).toBe('Nota: 8 Classificação: Bom');
            expect(executarExercicioIfBasicoComParametros(9.5)).toBe('Nota: 9.5 Classificação: Excelente');
            expect(executarExercicioIfBasicoComParametros(-1)).toBe('Nota: -1 Classificação: Nota inválida');
            expect(executarExercicioIfBasicoComParametros(11)).toBe('Nota: 11 Classificação: Nota inválida');
        });
    });
});