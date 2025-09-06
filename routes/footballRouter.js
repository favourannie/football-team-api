const { createPlayer, getAllPlayers, getPlayerByName, getPlayerByPosition, getPlayerByNumber, getASubstitute, getAllSubstitutes } = require('../controllers/footballController');


const router = require('express').Router();

router.post("/football", createPlayer)
router.get("/football", getAllPlayers)
router.get("/football/name/:name", getPlayerByName)
router.get("/football/number/:number", getPlayerByNumber)
router.get("/football/position/:position", getPlayerByPosition)
router.get("/football/substitute/:substitute", getASubstitute)
router.get("/football/substitutes", getAllSubstitutes)

module.exports = router;