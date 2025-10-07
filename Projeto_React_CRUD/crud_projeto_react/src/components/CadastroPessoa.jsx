import { useState } from 'react'

function CadastroPessoa() {
  const [pessoas, setPessoas] = useState([])
  const [pessoa, setPessoa] = useState({ nome: '', dataNascimento: '', telefone: '', endereco: '' })
  const [editIndex, setEditIndex] = useState(-1)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editIndex >= 0) {
      const updated = [...pessoas]
      updated[editIndex] = pessoa
      setPessoas(updated)
      setEditIndex(-1)
    } else {
      setPessoas([...pessoas, pessoa])
    }
    setPessoa({ nome: '', dataNascimento: '', telefone: '', endereco: '' })
  }

  const handleEdit = (index) => {
    setPessoa(pessoas[index])
    setEditIndex(index)
  }

  const handleDelete = (index) => {
    setPessoas(pessoas.filter((_, i) => i !== index))
  }

  return (
    <div>
      <h2>Cadastro de Pessoa</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nome da Pessoa:</label>
          <input 
            type="text"
            value={pessoa.nome}
            onChange={(e) => setPessoa({...pessoa, nome: e.target.value})}
            required 
          />
        </div>
        <div>
          <label>Data de Nascimento:</label>
          <input 
            type="date"
            value={pessoa.dataNascimento}
            onChange={(e) => setPessoa({...pessoa, dataNascimento: e.target.value})}
            required 
          />
        </div>
        <div>
          <label>Telefone:</label>
          <input 
            type="tel"
            value={pessoa.telefone}
            onChange={(e) => setPessoa({...pessoa, telefone: e.target.value})}
            required 
          />
        </div>
        <div>
          <label>Endereço:</label>
          <input 
            type="text"
            value={pessoa.endereco}
            onChange={(e) => setPessoa({...pessoa, endereco: e.target.value})}
            required 
          />
        </div>
        <button type="submit">{editIndex >= 0 ? 'Atualizar' : 'Cadastrar'}</button>
      </form>
      
      <h3>Lista de Pessoas</h3>
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Data de Nascimento</th>
            <th>Telefone</th>
            <th>Endereço</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {pessoas.map((p, index) => (
            <tr key={index}>
              <td>{p.nome}</td>
              <td>{p.dataNascimento}</td>
              <td>{p.telefone}</td>
              <td>{p.endereco}</td>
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

export default CadastroPessoa