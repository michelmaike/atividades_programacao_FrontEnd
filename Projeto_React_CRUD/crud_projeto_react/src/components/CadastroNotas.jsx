import { useState } from 'react'

function CadastroNotas() {
  const [notas, setNotas] = useState([])
  const [nota, setNota] = useState({ nomeAluno: '', nota1: '', nota2: '', nota3: '' })
  const [editIndex, setEditIndex] = useState(-1)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editIndex >= 0) {
      const updated = [...notas]
      updated[editIndex] = nota
      setNotas(updated)
      setEditIndex(-1)
    } else {
      setNotas([...notas, nota])
    }
    setNota({ nomeAluno: '', nota1: '', nota2: '', nota3: '' })
  }

  const handleEdit = (index) => {
    setNota(notas[index])
    setEditIndex(index)
  }

  const handleDelete = (index) => {
    setNotas(notas.filter((_, i) => i !== index))
  }

  const calcularMedia = (n1, n2, n3) => {
    return ((parseFloat(n1) + parseFloat(n2) + parseFloat(n3)) / 3).toFixed(1)
  }

  return (
    <div>
      <h2>Cadastro de Notas</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nome do Aluno:</label>
          <input 
            type="text"
            value={nota.nomeAluno}
            onChange={(e) => setNota({...nota, nomeAluno: e.target.value})}
            required 
          />
        </div>
        <div>
          <label>Nota 1:</label>
          <input 
            type="number" 
            min="0" 
            max="10" 
            step="0.1"
            value={nota.nota1}
            onChange={(e) => setNota({...nota, nota1: e.target.value})}
            required 
          />
        </div>
        <div>
          <label>Nota 2:</label>
          <input 
            type="number" 
            min="0" 
            max="10" 
            step="0.1"
            value={nota.nota2}
            onChange={(e) => setNota({...nota, nota2: e.target.value})}
            required 
          />
        </div>
        <div>
          <label>Nota 3:</label>
          <input 
            type="number" 
            min="0" 
            max="10" 
            step="0.1"
            value={nota.nota3}
            onChange={(e) => setNota({...nota, nota3: e.target.value})}
            required 
          />
        </div>
        <button type="submit">{editIndex >= 0 ? 'Atualizar' : 'Cadastrar'}</button>
      </form>
      
      <h3>Lista de Notas</h3>
      <table>
        <thead>
          <tr>
            <th>Nome do Aluno</th>
            <th>Nota 1</th>
            <th>Nota 2</th>
            <th>Nota 3</th>
            <th>Média</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {notas.map((n, index) => (
            <tr key={index}>
              <td>{n.nomeAluno}</td>
              <td>{n.nota1}</td>
              <td>{n.nota2}</td>
              <td>{n.nota3}</td>
              <td>{calcularMedia(n.nota1, n.nota2, n.nota3)}</td>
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

export default CadastroNotas