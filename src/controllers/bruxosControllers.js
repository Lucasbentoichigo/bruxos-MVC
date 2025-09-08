import dados from "../models/dados.js"
const { bruxos } = dados;

const getAllBruxos = (req, res) => {
    const {nome, casa, ano, varinha, mascote, patrono, especialidade, vivo} = req.query;
    
    let resultado = bruxos;

    if (nome) {
        resultado = resultado.filter((b) => 
            b.nome.toLowerCase().includes(nome.toLowerCase())
        );
    }
    
    if (casa) {
        resultado = resultado.filter((b) => 
            b.casa.toLowerCase().includes(casa.toLowerCase())
        );
    }

    if (ano) {
        resultado = resultado.filter(b => b.ano == ano);
      }

      if (varinha) {
        resultado = resultado.filter((b) => 
            b.varinha.toLowerCase().includes(varinha.toLowerCase())
        );
    }
      
    if (mascote) {
        resultado = resultado.filter((b) => 
            b.mascote.toLowerCase().includes(mascote.toLowerCase())
        );
    }
    
    if (patrono) {
        resultado = resultado.filter((b) => 
            b.patrono.toLowerCase().includes(patrono.toLowerCase())
        );
    }

    if (vivo !== undefined) {
        resultado = resultado.filter((b) => b.vivo === (vivo === 'true'));
    }


      if (especialidade) {
        resultado = resultado.filter(b => b.especialidade.toLowerCase().includes(especialidade.toLowerCase()));
      }
    
    res.status(200).json({
        total: resultado.length,
        data: resultado
    })
}

const getBruxosById = (req, res) => {
    const id = parseInt(req.params.id);
    
    const bruxo = bruxos.find(b => b.id === id);
    if (bruxo) {
        res.status(200).json(bruxo);
    } else {
        res.status(400).json({
            mensagem: "Erro 404: Bruxo não encontrado!"
    });
    }
};


export { getAllBruxos, getBruxosById }