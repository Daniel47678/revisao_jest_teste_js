const express = require('express');
const router = express.Router();
const lacos = require('../js/lacoderepeticao.js');

router.get('/while', (req, res) => {
    try {
        const resultado = lacos.executarExercicioWhile();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/do-while', (req, res) => {
    try {
        const resultado = lacos.executarExercicioDoWhile();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/for', (req, res) => {
    try {
        const resultado = lacos.executarExercicioFor();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/map', (req, res) => {
    try {
        const resultado = lacos.executarExercicioMap();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/foreach', (req, res) => {
    try {
        const resultado = lacos.executarExercicioForEach();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// NOVAS ROTAS 
router.post('/while', (req, res) => {
    try {
        const { limite } = req.body;
        if (limite === undefined) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetro "limite" é obrigatório no body' 
            });
        }
        const resultado = lacos.executarExercicioWhileComParametros(limite);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.post('/do-while', (req, res) => {
    try {
        const { limite } = req.body;
        if (limite === undefined) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetro "limite" é obrigatório no body' 
            });
        }
        const resultado = lacos.executarExercicioDoWhileComParametros(limite);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.post('/for', (req, res) => {
    try {
        const { limite } = req.body;
        if (limite === undefined) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetro "limite" é obrigatório no body' 
            });
        }
        const resultado = lacos.executarExercicioForComParametros(limite);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.post('/map', (req, res) => {
    try {
        const { numeros, multiplicador } = req.body;
        if (!numeros || !Array.isArray(numeros)) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetro "numeros" (array) é obrigatório no body' 
            });
        }
        if (multiplicador === undefined) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetro "multiplicador" é obrigatório no body' 
            });
        }
        const resultado = lacos.executarExercicioMapComParametros(numeros, multiplicador);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.post('/foreach', (req, res) => {
    try {
        const { elementos } = req.body;
        if (!elementos || !Array.isArray(elementos)) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetro "elementos" (array) é obrigatório no body' 
            });
        }
        const resultado = lacos.executarExercicioForEachComParametros(elementos);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;