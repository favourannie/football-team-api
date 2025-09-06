const footballModel = require("../models/playerModel")

exports.createPlayer = async (req,res)=>{
    try {
        const { club, playerName, age, number, country, position, substitute } = req.body;
        const positionLimits = {
                    "goalkeeper": 1,
                    "leftwing": 1,
                    "rightwing": 1,
                    "center-forward": 1,
                    "center-back": 2,
                    "left-back": 1,
                    "attacking-midfielder": 2,
                    "defensive-midfielder": 1,
                    "right-back": 1
                };
        const substituteLimits = {
                    "goalkeeper": 1,
                    "forward": 1,
                    "midfielder": 1
                };
        const playerCount = await footballModel.countDocuments();
        if(playerCount >= 14){
            return res.status(400).json({
                message: "Player limit reached"
            });
        } else { 
            if (position) {
                const currentPosition = position.toLowerCase();
                const count = await footballModel.countDocuments({ position: currentPosition });
                if (positionLimits[currentPosition] !== undefined && count >= positionLimits[currentPosition]) {
                    return res.status(400).json({
                        message: `Exceeded ${currentPosition} limit`
                    });
                }
            } else if (substitute) {
                const currentSubstitute = substitute.toLowerCase();
                const count = await footballModel.countDocuments({ substitute: currentSubstitute });
                if (substituteLimits[currentSubstitute] !== undefined && count >= substituteLimits[currentSubstitute]) {
                    return res.status(400).json({
                        message: `Exceeded ${currentSubstitute} limit`
                    });
                }
            }
            const player = await footballModel.create({
                club,
                playerName,
                age,
                number,
                country,
                position,
                substitute
            });
            res.status(201).json({
                message: "Player created successfully",
                data: player
            });
        }
    } catch (error) {
        res.status(500).json({
            message: "Internal Server error",
            error: error.message
        })
    }
}

exports.getAllPlayers = async (req, res) => {
    try {
        const players = await footballModel.find();
        res.status(200).json({
            message: "Players retrieved successfully",
            data: players
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal Server error",
            error: error.message
        });
    }
}

exports.getPlayerByName = async (req, res) => {
    try {
        const { name } = req.params;
        const player = await footballModel.findOne({ playerName: name });
        if (!player) {
            return res.status(404).json({
                message: `Player with name: ${name} not found`
            });
        }
        res.status(200).json({
            message: "Player retrieved successfully",
            data: player
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal Server error",
            error: error.message
        });
    }
}

exports.getPlayerByNumber = async (req,res)=>{
    try {
        const { number } = req.params;
        const player = await footballModel.findOne({ number: number });
        if (!player) {
            return res.status(404).json({
                message: `Player with number: ${number} not found`
            });
        }
        res.status(200).json({
            message: "Player retrieved successfully",
            data: player
        });
    } catch (error) {
        
    }
}

exports.getASubstitute = async (req, res) => {
    try {
        const { substitute } = req.params;
        const players = await footballModel.find({ substitute: substitute });
        if (players.length === 0) {
            return res.status(404).json({
                message: `No players found as substitute: ${substitute}`
            });
        }
        res.status(200).json({
            message: "Players retrieved successfully",
            data: players
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal Server error",
            error: error.message
        });
    }
}

exports.getAllSubstitutes = async (req, res) => {
    try {
        const substitutes = await footballModel.find({ substitute: { $ne: null } });
        if (substitutes.length === 0) {
            return res.status(404).json({
                message: `No substitutes found`
            });
        }
        res.status(200).json({
            message: "Substitutes retrieved successfully",
            data: substitutes
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal Server error",
            error: error.message
        });
    }
}

exports.getPlayerByPosition = async (req, res) => {
    try {
        const { position } = req.params;
        const players = await footballModel.find({ position: position });
        if (players.length === 0) {
            return res.status(404).json({
                message: `No players found in position: ${position}`
            });
        }
        res.status(200).json({
            message: "Players retrieved successfully",
            data: players
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal Server error",
            error: error.message
        });
    }
}   
