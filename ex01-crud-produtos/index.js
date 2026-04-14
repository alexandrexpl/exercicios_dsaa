// Banco de dados em memória
let produtos = [];
let proximoId = 1;

const crud = {
    listar: () => {
        return produtos;
    },

    inserir: (nome, preco) => {
        if (!nome || preco === undefined) {
            return "Erro: um produto deve ter nome e preço.";
        }
        if (typeof preco !== 'number') {
            return "Erro: Preço deve ser um número.";
        }
        const novo = { id: proximoId++, nome, preco };
        produtos.push(novo);
        return novo;
    },

    buscarPorId: (id) => {
        if (typeof id !== 'number') return "Erro: o id deve ser um número.";
        
        const produto = produtos.find(p => p.id === id);
        if (!produto) return "Não há produtos";
        
        return produto;
    },

    atualizar: (id, dados) => {
        if (typeof id !== 'number') return "Erro: o id deve ser um número.";
        
        const index = produtos.findIndex(p => p.id === id);
        if (index === -1) return "Não há produtos"; 

        if (!dados.nome && dados.preco === undefined) {
            return "Erro: pelo menos um dos campos deve existir (nome ou preço).";
        }

        produtos[index] = { ...produtos[index], ...dados };
        return produtos[index];
    },

    deletar: (id) => {
        if (typeof id !== 'number') return "Erro: o id deve ser um número.";

        const index = produtos.findIndex(p => p.id === id);
        if (index === -1) return "Não há produtos";

        produtos.splice(index, 1);
        return "Produto deletado com sucesso.";
    }
};

console.log("Inserindo:", crud.inserir("Mouse", 50));
console.log("Buscando ID 1:", crud.buscarPorId(1));
console.log("Buscando ID inexistente:", crud.buscarPorId(99));
console.log("Deletando ID 1:", crud.deletar(1));
console.log("Deletando novamente:", crud.deletar(1));
console.log("Teste de erro ID inexistente:", crud.buscarPorId(500));