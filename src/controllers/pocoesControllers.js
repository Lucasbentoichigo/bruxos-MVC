import dados from "../models/dados.js"
const { pocoes } = dados;

const getAllPocoes = (req, res) => {
    const { nome, efeito } = req.query;

    let resultado = pocoes;

    if (nome) {
        resultado = resultado.filter((p) => 
            p.nome.toLowerCase().includes(nome.toLowerCase())
        );
    }
    
    if (efeito) {
        resultado = resultado.filter((p) => 
            p.efeito.toLowerCase().includes(efeito.toLowerCase())
        );
    }
    res.status(200).json({
        total: resultado.length,
        data: resultado
    })
}
    
const getPocoesById = (req, res) => {
    const id = parseInt(req.params.id);
    
    const pocao = pocoes.find(p => p.id === id);
    if (pocao) {
        res.status(200).json(pocao);
    } else {
        res.status(400).json({
            mensagem: "Erro 404: Poção não encontrado!"
    });
    }
};

export { getAllPocoes, getPocoesById }