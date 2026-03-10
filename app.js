'use strict'

// Funções de Banco de Dados
const lerBanco = () => JSON.parse(localStorage.getItem('db_produtos')) ?? []
const salvarBanco = (dados) => localStorage.setItem('db_produtos', JSON.stringify(dados))

// Função para deletar um único item
const deletarItem = (index) => {
    const db = lerBanco();
    db.splice(index, 1)
    salvarBanco(db)
    atualizarTela()
}

// Função para limpar TODO o banco de dados
const limparTodoEstoque = () => {
    if (confirm("Tem certeza que deseja apagar todos os produtos?")) {
        salvarBanco([]) // Salva uma lista vazia
        atualizarTela()
    }
}

const criarLinha = (produto, index) => {
    const corpoTabela = document.getElementById('corpoTabela')
    const tr = document.createElement('tr')
    tr.className = "hover:bg-slate-50 transition-colors border-b border-slate-100"

    // Coluna Código
    const tdCodigo = document.createElement('td')
    tdCodigo.className = "px-6 py-4 text-slate-500 font-mono text-sm"
    tdCodigo.textContent = produto.codigo

    // Coluna Nome
    const tdNome = document.createElement('td')
    tdNome.className = "px-6 py-4 text-slate-800 font-medium"
    tdNome.textContent = produto.nome

    // Coluna Quantidade
    const tdQuant = document.createElement('td')
    tdQuant.className = "px-6 py-4 text-center"
    const span = document.createElement('span')
    span.className = "bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold"
    span.textContent = produto.quantidade
    tdQuant.appendChild(span)

    // Botão Deletar
    const tdAcao = document.createElement('td')
    tdAcao.className = "px-6 py-4 text-center"
    const btnExcluir = document.createElement('button')
    btnExcluir.textContent = "Excluir"
    btnExcluir.className = "text-red-500 hover:text-red-700 font-semibold text-sm transition-colors cursor-pointer"
    btnExcluir.onclick = () => deletarItem(index) 
    
    tdAcao.appendChild(btnExcluir)

    tr.append(tdCodigo, tdNome, tdQuant, tdAcao)
    corpoTabela.appendChild(tr)
}

const limparTabelaHTML = () => {
    const corpoTabela = document.getElementById('corpoTabela')
    corpoTabela.innerHTML = '' // Forma mais simples de limpar a tabela
}

const atualizarTela = () => {
    limparTabelaHTML()
    const db = lerBanco()
    db.forEach((item, i) => criarLinha(item, i))
}

const adicionarProduto = () => {
    const inputNome = document.getElementById('produtoNome')
    const inputQuantidade = document.getElementById('quantidadeProduto')
    
    if (!inputNome.value.trim() || !inputQuantidade.value) {
        alert("Preencha todos os campos!")
        return
    }
    
    const novoProduto = {
        codigo: `#${Math.floor(Math.random() * 1000000)}`,
        nome: inputNome.value,
        quantidade: inputQuantidade.value
    }
    
    const db = lerBanco()
    db.push(novoProduto)
    salvarBanco(db) 
    
    atualizarTela()
    
    // Limpa os campos após adicionar
    inputNome.value = ""
    inputQuantidade.value = ""
    inputNome.focus()
}

// Inicialização: carrega os dados quando a página abre
atualizarTela()