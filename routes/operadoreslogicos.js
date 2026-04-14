const express = require('express');
const router = express.Router();
const logicos = require('../js/operadoreslogicos.js');

router.get('/and', (req, res) => {
    try {
        const resultado = logicos.executarExercicioAnd();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/or', (req, res) => {
    try {
        const resultado = logicos.executarExercicioOr();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/not', (req, res) => {
    try {
        const resultado = logicos.executarExercicioNot();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// NOVAS ROTAS 
router.post('/and', (req, res) => {
    try {
        const { a, b, limite } = req.body;
        if (a === undefined || b === undefined || limite === undefined) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetros "a", "b" e "limite" são obrigatórios no body' 
            });
        }
        const resultado = logicos.executarExercicioAndComParametros(a, b, limite);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.post('/or', (req, res) => {
    try {
        const { a, b, limite } = req.body;
        if (a === undefined || b === undefined || limite === undefined) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetros "a", "b" e "limite" são obrigatórios no body' 
            });
        }
        const resultado = logicos.executarExercicioOrComParametros(a, b, limite);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.post('/not', (req, res) => {
    try {
        const { a, b } = req.body;
        if (a === undefined || b === undefined) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetros "a" e "b" são obrigatórios no body' 
            });
        }
        const resultado = logicos.executarExercicioNotComParametros(a, b);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;