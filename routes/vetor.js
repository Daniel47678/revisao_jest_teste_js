const express = require('express');
const router = express.Router();
const vetor = require('../js/vetor.js');

router.get('/busca', (req, res) => {
    try {
        const resultado = vetor.executarExercicioBuscaVetor();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/soma', (req, res) => {
    try {
        const resultado = vetor.executarExercicioSomaVetor();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// NOVAS ROTAS 
router.post('/busca', (req, res) => {
    try {
        const { numeros, busca } = req.body;
        if (!numeros || !Array.isArray(numeros)) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetro "numeros" (array) é obrigatório no body' 
            });
        }
        if (busca === undefined) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetro "busca" é obrigatório no body' 
            });
        }
        const resultado = vetor.executarExercicioBuscaVetorComParametros(numeros, busca);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.post('/soma', (req, res) => {
    try {
        const { numeros } = req.body;
        if (!numeros || !Array.isArray(numeros)) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetro "numeros" (array) é obrigatório no body' 
            });
        }
        const resultado = vetor.executarExercicioSomaVetorComParametros(numeros);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;