import dados from "../models/dados.js"
const { animais } = dados;

const getAllAnimais = (req, res) => {
    const { nome, tipo } = req.query;

    let resultado = animais;

    if (nome) {
        resultado = resultado.filter((a) => 
            a.nome.toLowerCase().includes(nome.toLowerCase())
        );
    }
    
    if (tipo) {
        resultado = resultado.filter((a) => 
            a.tipo.toLowerCase().includes(tipo.toLowerCase())
        );
    }
    res.status(200).json({
        total: resultado.length,
        data: resultado
    })
}

const getAnimaisById = (req, res) => {
    const id = parseInt(req.params.id);
    
    const animal = animais.find(a => a.id === id);
    if (animal) {
        res.status(200).json(animal);
    } else {
        res.status(400).json({
            mensagem: "Erro 404: Animal não encontrado!"
    });
    }
};

export { getAllAnimais, getAnimaisById }