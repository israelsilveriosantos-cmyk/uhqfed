const express = require('express');
const fs = require('fs');
const app = express();
const ARQ = 'dados.json';

app.use(express.json());

const ler = () => JSON.parse(fs.readFileSync(ARQ, 'utf-8'));
const salvar = (d) => fs.writeFileSync(ARQ, JSON.stringify(d, null, 2));

app.get('/itens', (req, res) => {
    res.json(ler());
});

app.post('/itens', (req, res) => {
    const itens = ler();
    const novoItem = {
        id: Date.now(),
        ...req.body
    };
    itens.push(novoItem);
    salvar(itens);
    res.status(201).json(novoItem);
});

app.delete('/itens/:id', (req, res) => {
    const idParam = Number(req.params.id);
    const itens = ler();
    const index = itens.findIndex(item => item.id === idParam);

    if (index === -1) {
        return res.status(404).json({ erro: 'Item não encontrado.' });
    }

    itens.splice(index, 1);
    salvar(itens);
    res.json({ mensagem: 'Item removido com sucesso.' });
});

app.listen(3001, () => console.log('http://localhost:3001'));
