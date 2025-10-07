import { useState } from 'react'

function CadastroAluno() {
  const [alunos, setAlunos] = useState([])
  const [aluno, setAluno] = useState({ nome: '', matricula: '', telefone: '', curso: '', notas: '' })
  const [editIndex, setEditIndex] = useState(-1)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editIndex >= 0) {
      const updated = [...alunos]
      updated[editIndex] = aluno
      setAlunos(updated)
      setEditIndex(-1)
    } else {
      setAlunos([...alunos, aluno])
    }
    setAluno({ nome: '', matricula: '', telefone: '', curso: '', notas: '' })
  }

  const handleEdit = (index) => {
    setAluno(alunos[index])
    setEditIndex(index)
  }

  const handleDelete = (index) => {
    setAlunos(alunos.filter((_, i) => i !== index))
  }

  return (
    <div>
      <h2>Cadastro de Alunos</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nome do Aluno:</label>
          <input 
            type="text"
            value={aluno.nome}
            onChange={(e) => setAluno({...aluno, nome: e.target.value})}
            required 
          />
        </div>
        <div>
          <label>Matrícula:</label>
          <input 
            type="text"
            value={aluno.matricula}
            onChange={(e) => setAluno({...aluno, matricula: e.target.value})}
            required 
          />
        </div>
        <div>
          <label>Telefone de Contato:</label>
          <input 
            type="tel"
            value={aluno.telefone}
            onChange={(e) => setAluno({...aluno, telefone: e.target.value})}
            required 
          />
        </div>
        <div>
          <label>Curso:</label>
          <input 
            type="text"
            value={aluno.curso}
            onChange={(e) => setAluno({...aluno, curso: e.target.value})}
            required 
          />
        </div>
        <div>
          <label>Notas:</label>
          <input 
            type="text"
            value={aluno.notas}
            onChange={(e) => setAluno({...aluno, notas: e.target.value})}
            placeholder="Ex: 8.5, 9.0, 7.5"
            required 
          />
        </div>
        <button type="submit">{editIndex >= 0 ? 'Atualizar' : 'Cadastrar'}</button>
      </form>
      
      <h3>Lista de Alunos</h3>
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Matrícula</th>
            <th>Telefone</th>
            <th>Curso</th>
            <th>Notas</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {alunos.map((a, index) => (
            <tr key={index}>
              <td>{a.nome}</td>
              <td>{a.matricula}</td>
              <td>{a.telefone}</td>
              <td>{a.curso}</td>
              <td>{a.notas}</td>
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

export default CadastroAluno