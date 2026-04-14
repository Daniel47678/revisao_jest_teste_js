const express = require('express');
const router = express.Router();
const condicionais = require('../js/estruturascondicionais.js');

router.get('/if-simples', (req, res) => {
    try {
        const resultado = condicionais.executarExercicioIfSimples();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/if-composto', (req, res) => {
    try {
        const resultado = condicionais.executarExercicioIfComposto();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/ternario', (req, res) => {
    try {
        const resultado = condicionais.executarExercicioTernario();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/if-basico', (req, res) => {
    try {
        const resultado = condicionais.executarExercicioIfBasico();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// NOVAS ROTAS
router.post('/if-simples', (req, res) => {
    try {
        const { numero } = req.body;
        if (numero === undefined) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetro "numero" é obrigatório no body' 
            });
        }
        const resultado = condicionais.executarExercicioIfSimplesComParametros(numero);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.post('/if-composto', (req, res) => {
    try {
        const { numero } = req.body;
        if (numero === undefined) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetro "numero" é obrigatório no body' 
            });
        }
        const resultado = condicionais.executarExercicioIfCompostoComParametros(numero);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.post('/ternario', (req, res) => {
    try {
        const { idade } = req.body;
        if (idade === undefined) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetro "idade" é obrigatório no body' 
            });
        }
        const resultado = condicionais.executarExercicioTernarioComParametros(idade);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.post('/if-basico', (req, res) => {
    try {
        const { nota } = req.body;
        if (nota === undefined) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetro "nota" é obrigatório no body' 
            });
        }
        const resultado = condicionais.executarExercicioIfBasicoComParametros(nota);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;