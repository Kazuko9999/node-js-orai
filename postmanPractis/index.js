// path vagy express ugyan az mint a Math könyvtár
// modulokat/könyvtárakat hivunk meg, használatra
const express = require('express')

//ˇˇˇútvonalak megadásaˇˇˇ
const path = require('path')
//ˇˇˇkönnyebb kommunikáció JSON formátumbanˇˇˇ
const bp = require('body-parser')

//ˇˇˇszerverAlkalmazásˇˇˇ
const app = express();

//app.listen megadja hányas porton van a szerver
//Sikeres elérés üzenete
app.listen(3000, () => {
    console.log("SZERVER ONLINE CIG")
});
// npm init -y
//npm i epxress
//node index.js

//app. -al tudunk funkciókat meghívni (mint Math.Round)
// app. >>> consol alkalmazások
// .get - megadja, hogy mit várunk válaszként
//()-ek között a port után hol érhető el
//req -- kérés
//Res -- válasz
//res.send üzenet küldése
app.get('/', (req, res) => {
    res.send("Hello world")
})

let tempDB = [
    {
        id: 0,
        name: "Matyi",
        class: "11D"
    },
    {
        id: 1,
        name: "Krisz",
        class: "11D"
    }
]

app.get('/students', (req, res) => {
    res.send(tempDB)

});

//npm i nodemon
//npm audit fix --force


// id constans legyen egyenlő a request ID paraméterével
app.get('/student/:id', (req, res) => {
    //PL -- http://localhost:3001/student/0
    const id = parseInt(req.params.id);

    //
    //
    const temp = tempDB.find((temp) => temp.id == id)
    res.send(temp);
})


app.listen(3001, () => {
    console.log("STUDENT ONLINE CIGO")
})