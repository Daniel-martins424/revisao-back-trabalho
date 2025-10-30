const express = require('express')
const server = express()

server.use(express.json())

pets_lista = []

server.get("/pets", (req, res) => {
    res.json(pets_lista)
})

server.post("/pets", (req, res) =>{
    const nome = req.body.nome
    const especie = req.body.especie
    const idade = req.body.idade

    pets_lista.push(
        {
            nome,
            especie,
            idade
        }
    ); res.json({
        msg:"Cadastro de pets executado"
    })
})

server.listen(3000)