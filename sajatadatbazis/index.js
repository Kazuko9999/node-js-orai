
const express = require('express')
const path = require('path')
const bp = require('body-parser')
const app = express();

function addPlayers(list,nev,pont){
   list.push({
        name: nev,
        score: pont,
    })
}
function sortPlayers(list){
    let temporarySomething = []
    for (let i = 0; i < Babies.length; i++) {
        {
            for (let j = 0; j < list.length - 1; j++)
                if (list[j].score < list[j + 1].score) {
                    temporarySomething = list[j]
                    list[j] = Babies[j + 1]
                    list[j + 1] = temporarySomething
                }
        }

    }
}
function removePlayers(list,nev){
    for (let i = 0; i < list.length; i++) {
        if (list[i].name == nev){
           list.splice([i],1)
        }
        
    }
}

let Babies = [
    { 
        name : "rikárdó",
        score: 40
    },
    { 
        name : "kakimakifenci123",
        score: 119
    },
]
let Tetrises = [
    { 
        name : "kakimakifenci123",
        score: 184
    },
    { 
        name : "kakimakifenci123",
        score: 153
    },
]
let Fines = [
    { 
        name : "kakimakifenci123",
        score: 337
    },
    { 
        name : "ciger",
        score: 319
    },
]
let Prefires = [
    { 
        name : "kakimakifenci123",
        score: 115
    },
]
let Rainbolts = [
    { 
        name : "Fishy",
        score: 74
    },
    { 
        name : "kakimakifenci123",
        score: 33
    },
]

//addPlayers(Babies,"Faszhuszar",210)
//removePlayers(Babies,"rikárdó")
sortPlayers(Babies)

app.get('/babies', (req, res) => {
    res.send(Babies)

});
app.get('/tetrises', (req, res) => {
    res.send(Tetrises)

});
app.get('/fines', (req, res) => {
    res.send(Fines)

});
app.get('/prefires', (req, res) => {
    res.send(Prefires)

});
app.get('/rainbolts', (req, res) => {
    res.send(Rainbolts)

});



app.listen(3000, () => {
    console.log("SCORES ARE ONLINE MAFAKA")
})

