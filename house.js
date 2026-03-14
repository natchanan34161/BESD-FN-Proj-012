const express = require('express')
const router = express.Router()
const connection = require('./mysql')
const e = require('express')
const path = require('path')
const fs = require('fs')
require('dotenv').config()
const { error } = require('console')

// Create New house
router.post('/create', (req, res) => {
    const houseBody = req.body;
    const sqlText = 'INSERT INTO `house` (`houseId`, `ownerFirstName`, `ownerLastName`, `ownerTel`, `ownerEmail`) VALUES (?, ?, ?, ?, ?)'
    connection.query(sqlText, [houseBody.houseId, houseBody.ownerFirstName, houseBody.ownerLastName, houseBody.ownerTel, houseBody.ownerEmail], (err, result) => {
        if (!err) {
            res.status(201).json({msg: 'Create OK'})
        } else {
            res.status(500).json({msg: err})
        }
    })
})

// R = READ ALL
router.get('/', (req, res) => {
    const sqlText = 'SELECT * FROM house'
    connection.query(sqlText, (err, result) => {
        if (!err) {
            res.status(200).json({result: 1, data: result, user: req.user})
        } else {
            res.status(500).json({result: 0})
        }
    })
})

// R = READ FROM ID
router.get('/:id', (req, res) => {
    const id = req.params.id
    const sqlText = 'SELECT * FROM house WHERE houseId = ?'
    connection.query(sqlText, [id], (err, result) => {
        if (!err) {
            if (result.length > 0) {
                res.status(200).json({result: 1, data: result})
            }else {
                res.status(404).json({result: 1})
            }
        }
    })
})

// U = UPDATE
router.put('/:id', (req, res) => {
    const id = req.params.id
    const editContent = req.body
    const sqlText = 'UPDATE `house` SET `ownerFirstName`=?,`ownerLastName`=?,`ownerTel`=?,`ownerEmail`=? WHERE `house`.`houseId` = ?'
    const update = [
        editContent.ownerFirstName,
        editContent.ownerLastName,
        editContent.ownerTel,
        editContent.ownerEmail,
        id
    ]
    connection.query(sqlText, update, (err, result) => {
        if (!err) {
            if (result.changedRows > 0)
                res.status(200).json({msg: 'Update OK'})
            else
                res.status(200).json({msg: 'Nothing changed'})
            console.log(result)
        } else {
            res.status(500).json({msg: err})
        }
    })
})

// D = DELETE
router.delete('/:id', (req, res) => {
    const id = req.params.id
    const sqlText = 'DELETE FROM house WHERE `house`.`houseId` = ?'
    connection.query(sqlText, [id], (err, result) => {
        if (!err) {
            if (result.affectedRows > 0) {
                res.status(200).json({msg: 'Delete OK'})
            } else {
                res.status(404).json({msg: 'ID not found'})
            }
        } else {
            res.status(500).json({msg: err})
        }
    })
})

module.exports = router