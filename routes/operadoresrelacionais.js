const express = require('express');
const router = express.Router();
const relacionais = require('../js/operadoresrelacionais.js');

router.get('/maior', (req, res) => {
    try {
        const resultado = relacionais.executarExercicioMaior();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/menor', (req, res) => {
    try {
        const resultado = relacionais.executarExercicioMenor();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/maior-igual', (req, res) => {
    try {
        const resultado = relacionais.executarExercicioMaiorIgual();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/menor-igual', (req, res) => {
    try {
        const resultado = relacionais.executarExercicioMenorIgual();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/igual', (req, res) => {
    try {
        const resultado = relacionais.executarExercicioIgual();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/diferente', (req, res) => {
    try {
        const resultado = relacionais.executarExercicioDiferente();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// NOVAS ROTAS 
router.post('/maior', (req, res) => {
    try {
        const { a, b } = req.body;
        if (a === undefined || b === undefined) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetros "a" e "b" são obrigatórios no body' 
            });
        }
        const resultado = relacionais.executarExercicioMaiorComParametros(a, b);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.post('/menor', (req, res) => {
    try {
        const { a, b } = req.body;
        if (a === undefined || b === undefined) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetros "a" e "b" são obrigatórios no body' 
            });
        }
        const resultado = relacionais.executarExercicioMenorComParametros(a, b);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.post('/maior-igual', (req, res) => {
    try {
        const { a, b } = req.body;
        if (a === undefined || b === undefined) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetros "a" e "b" são obrigatórios no body' 
            });
        }
        const resultado = relacionais.executarExercicioMaiorIgualComParametros(a, b);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.post('/menor-igual', (req, res) => {
    try {
        const { a, b } = req.body;
        if (a === undefined || b === undefined) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetros "a" e "b" são obrigatórios no body' 
            });
        }
        const resultado = relacionais.executarExercicioMenorIgualComParametros(a, b);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.post('/igual', (req, res) => {
    try {
        const { a, b } = req.body;
        if (a === undefined || b === undefined) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetros "a" e "b" são obrigatórios no body' 
            });
        }
        const resultado = relacionais.executarExercicioIgualComParametros(a, b);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.post('/diferente', (req, res) => {
    try {
        const { a, b } = req.body;
        if (a === undefined || b === undefined) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetros "a" e "b" são obrigatórios no body' 
            });
        }
        const resultado = relacionais.executarExercicioDiferenteComParametros(a, b);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;