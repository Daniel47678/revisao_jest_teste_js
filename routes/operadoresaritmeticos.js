const express = require('express');
const router = express.Router();
const aritmeticos = require('../js/operadoresaritmeticos.js');

router.get('/soma', (req, res) => {
    try {
        const resultado = aritmeticos.executarExercicioSoma();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/subtracao', (req, res) => {
    try {
        const resultado = aritmeticos.executarExercicioSubtracao();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/multiplicacao', (req, res) => {
    try {
        const resultado = aritmeticos.executarExercicioMultiplicacao();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/divisao', (req, res) => {
    try {
        const resultado = aritmeticos.executarExercicioDivisao();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/resto', (req, res) => {
    try {
        const resultado = aritmeticos.executarExercicioResto();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/potencia', (req, res) => {
    try {
        const resultado = aritmeticos.executarExercicioPotencia();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/raiz', (req, res) => {
    try {
        const resultado = aritmeticos.executarExercicioRaiz();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// NOVAS ROTAS
router.post('/soma', (req, res) => {
    try {
        const { a, b } = req.body;
        if (a === undefined || b === undefined) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetros "a" e "b" são obrigatórios no body' 
            });
        }
        const resultado = aritmeticos.executarExercicioSomaComParametros(a, b);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.post('/subtracao', (req, res) => {
    try {
        const { a, b } = req.body;
        if (a === undefined || b === undefined) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetros "a" e "b" são obrigatórios no body' 
            });
        }
        const resultado = aritmeticos.executarExercicioSubtracaoComParametros(a, b);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.post('/multiplicacao', (req, res) => {
    try {
        const { a, b } = req.body;
        if (a === undefined || b === undefined) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetros "a" e "b" são obrigatórios no body' 
            });
        }
        const resultado = aritmeticos.executarExercicioMultiplicacaoComParametros(a, b);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.post('/divisao', (req, res) => {
    try {
        const { a, b } = req.body;
        if (a === undefined || b === undefined) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetros "a" e "b" são obrigatórios no body' 
            });
        }
        if (b === 0) {
            return res.status(400).json({ 
                success: false, 
                error: 'Divisão por zero não é permitida' 
            });
        }
        const resultado = aritmeticos.executarExercicioDivisaoComParametros(a, b);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;