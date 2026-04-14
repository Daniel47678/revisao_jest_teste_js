const express = require('express');
const router = express.Router();
const variaveis = require('../js/variaveis.js');

router.get('/let', (req, res) => {
    try {
        const resultado = variaveis.executarExercicioLet();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/const', (req, res) => {
    try {
        const resultado = variaveis.executarExercicioConst();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/var', (req, res) => {
    try {
        const resultado = variaveis.executarExercicioVar();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// NOVAS ROTAS 
router.post('/let', (req, res) => {
    try {
        const { idade, anoAtual } = req.body;
        if (idade === undefined || anoAtual === undefined) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetros "idade" e "anoAtual" são obrigatórios no body' 
            });
        }
        const resultado = variaveis.executarExercicioLetComParametros(idade, anoAtual);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.post('/const', (req, res) => {
    try {
        const { raio } = req.body;
        if (raio === undefined) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetro "raio" é obrigatório no body' 
            });
        }
        const resultado = variaveis.executarExercicioConstComParametros(raio);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.post('/var', (req, res) => {
    try {
        const { nome } = req.body;
        if (nome === undefined) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetro "nome" é obrigatório no body' 
            });
        }
        const resultado = variaveis.executarExercicioVarComParametros(nome);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;