const express = require('express');
const router = express.Router();
const switchExercicio = require('../js/swicth.js');

router.get('/dia-semana', (req, res) => {
    try {
        const resultado = switchExercicio.executarExercicioSwitch();
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

//nova rota

router.post('/dia-semana', (req, res) => {
    try {
        const { dia } = req.body;
        if (dia === undefined) {
            return res.status(400).json({ 
                success: false, 
                error: 'Parâmetro "dia" é obrigatório no body (valor entre 1 e 7)' 
            });
        }
        const resultado = switchExercicio.executarExercicioSwitchComParametros(dia);
        res.json({ success: true, data: resultado });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;