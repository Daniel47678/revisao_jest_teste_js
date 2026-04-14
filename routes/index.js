const express = require('express');
const router = express.Router();

const variaveisRouter = require('./variaveis');
const aritmeticosRouter = require('./operadoresaritmeticos');
const condicionaisRouter = require('./estruturascondicionais');
const relacionaisRouter = require('./operadoresrelacionais');
const logicosRouter = require('./operadoreslogicos');
const switchRouter = require('./switch');
const lacosRouter = require('./lacoderepeticao');
const vetoresRouter = require('./vetor');

router.use('/variaveis', variaveisRouter);
router.use('/aritmeticos', aritmeticosRouter);
router.use('/condicionais', condicionaisRouter);
router.use('/relacionais', relacionaisRouter);
router.use('/logicos', logicosRouter);
router.use('/switch', switchRouter);
router.use('/lacos', lacosRouter);
router.use('/vetores', vetoresRouter);

module.exports = router;

