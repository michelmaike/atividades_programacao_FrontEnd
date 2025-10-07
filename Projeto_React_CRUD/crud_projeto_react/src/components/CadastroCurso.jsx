import { useState } from 'react'

function CadastroCurso() {
  const [cursos, setCursos] = useState([])
  const [curso, setCurso] = useState({ nomeEscola: '', endereco: '', telefone: '', nomeCurso: '', descricao: '' })
  const [editIndex, setEditIndex] = useState(-1)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editIndex >= 0) {
      const updated = [...cursos]
      updated[editIndex] = curso
      setCursos(updated)
      setEditIndex(-1)
    } else {
      setCursos([...cursos, curso])
    }
    setCurso({ nomeEscola: '', endereco: '', telefone: '', nomeCurso: '', descricao: '' })
  }

  const handleEdit = (index) => {
    setCurso(cursos[index])
    setEditIndex(index)
  }

  const handleDelete = (index) => {
    setCursos(cursos.filter((_, i) => i !== index))
  }

  return (
    <div>
      <h2>Cadastro de Cursos</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nome da Escola:</label>
          <input 
            type="text"
            value={curso.nomeEscola}
            onChange={(e) => setCurso({...curso, nomeEscola: e.target.value})}
            required 
          />
        </div>
        <div>
          <label>Endereço:</label>
          <input 
            type="text"
            value={curso.endereco}
            onChange={(e) => setCurso({...curso, endereco: e.target.value})}
            required 
          />
        </div>
        <div>
          <label>Telefone de Contato:</label>
          <input 
            type="tel"
            value={curso.telefone}
            onChange={(e) => setCurso({...curso, telefone: e.target.value})}
            required 
          />
        </div>
        <div>
          <label>Nome do Curso:</label>
          <input 
            type="text"
            value={curso.nomeCurso}
            onChange={(e) => setCurso({...curso, nomeCurso: e.target.value})}
            required 
          />
        </div>
        <div>
          <label>Descrição do Curso:</label>
          <textarea 
            rows="4"
            value={curso.descricao}
            onChange={(e) => setCurso({...curso, descricao: e.target.value})}
            required
          ></textarea>
        </div>
        <button type="submit">{editIndex >= 0 ? 'Atualizar' : 'Cadastrar'}</button>
      </form>
      
      <h3>Lista de Cursos</h3>
      <table>
        <thead>
          <tr>
            <th>Escola</th>
            <th>Endereço</th>
            <th>Telefone</th>
            <th>Curso</th>
            <th>Descrição</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {cursos.map((c, index) => (
            <tr key={index}>
              <td>{c.nomeEscola}</td>
              <td>{c.endereco}</td>
              <td>{c.telefone}</td>
              <td>{c.nomeCurso}</td>
              <td>{c.descricao}</td>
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

export default CadastroCurso