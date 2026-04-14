const express = require('express');
const app = express();
app.use(express.json());

let contatos = [];

app.get('/contatos', (req, res) => {
    res.json(contatos);
});

app.post('/contatos', (req, res) => {
    const { nome, telefone, email } = req.body;
    const novoContato = { nome, telefone, email };
    contatos.push(novoContato);
    res.status(201).json({ mensagem: "Inserir contato", contato: novoContato });
});

app.get('/contatos/:id', (req, res) => {
    res.json({ mensagem: `Buscar contato ${req.params.id}` });
});

app.put('/contatos/:id', (req, res) => {
    res.json({ mensagem: `Atualizar contato ${req.params.id}` });
});

app.delete('/contatos/:id', (req, res) => {
    res.json({ mensagem: `Deletar contato ${req.params.id}` });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`API de Contatos rodando em http://localhost:${PORT}`);
});