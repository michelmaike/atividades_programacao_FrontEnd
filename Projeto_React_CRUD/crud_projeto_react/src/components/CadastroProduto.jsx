import { useState } from 'react'

function CadastroProduto() {
  const [produtos, setProdutos] = useState([])
  const [produto, setProduto] = useState({ nome: '', preco: '', dataValidade: '' })
  const [editIndex, setEditIndex] = useState(-1)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editIndex >= 0) {
      const updated = [...produtos]
      updated[editIndex] = produto
      setProdutos(updated)
      setEditIndex(-1)
    } else {
      setProdutos([...produtos, produto])
    }
    setProduto({ nome: '', preco: '', dataValidade: '' })
  }

  const handleEdit = (index) => {
    setProduto(produtos[index])
    setEditIndex(index)
  }

  const handleDelete = (index) => {
    setProdutos(produtos.filter((_, i) => i !== index))
  }

  return (
    <div>
      <h2>Cadastro de Produtos</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nome do Produto:</label>
          <input 
            type="text" 
            value={produto.nome}
            onChange={(e) => setProduto({...produto, nome: e.target.value})}
            required 
          />
        </div>
        <div>
          <label>Preço do Produto:</label>
          <input 
            type="number" 
            step="0.01"
            value={produto.preco}
            onChange={(e) => setProduto({...produto, preco: e.target.value})}
            required 
          />
        </div>
        <div>
          <label>Data de Validade:</label>
          <input 
            type="date"
            value={produto.dataValidade}
            onChange={(e) => setProduto({...produto, dataValidade: e.target.value})}
            required 
          />
        </div>
        <button type="submit">{editIndex >= 0 ? 'Atualizar' : 'Cadastrar'}</button>
      </form>
      
      <h3>Lista de Produtos</h3>
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Preço</th>
            <th>Data de Validade</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {produtos.map((p, index) => (
            <tr key={index}>
              <td>{p.nome}</td>
              <td>R$ {p.preco}</td>
              <td>{p.dataValidade}</td>
              <td>
                <button onClick={() => handleEdit(index)}>Editar</button>
                <button onClick={() => handleDelete(index)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default CadastroProduto