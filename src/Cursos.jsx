import { useEffect, useState } from "react";
import axios from "axios";

function Cursos() {
  const [cursos, setCursos] = useState([]);

  const [editId, setEditId] = useState(null);
  const [titulo, setTitulo] = useState("");
  const [instrutor, setInstrutor] = useState("");
  const [carga, setCarga] = useState("");
  const [valor, setValor] = useState("");
  const [modalidade, setModalidade] = useState("");
  const [data, setData] = useState("");

  const API = "http://localhost:3002/cursos";

  const listar = async () => {
    const res = await axios.get(API);
    setCursos(res.data);
  };

  useEffect(() => {
    listar();
  }, []);

  const deletar = async (id) => {
    await axios.delete(`${API}/${id}`);
    listar();
  };

  const editar = (c) => {
    setEditId(c.id_curso);
    setTitulo(c.titulo);
    setInstrutor(c.instrutor);
    setCarga(c.carga_horaria);
    setValor(c.investimento);
    setModalidade(c.modalidade);
    setData(c.data_inicio?.substring(0, 10));
  };

  const salvarEdicao = async () => {
    await axios.put(`${API}/${editId}`, {
      titulo,
      instrutor,
      carga_horaria: carga,
      investimento: valor,
      modalidade,
      data_inicio: data
    });

    setEditId(null);

    setTitulo("");
    setInstrutor("");
    setCarga("");
    setValor("");
    setModalidade("");
    setData("");

    listar();
  };

  return (
    <div>
      <h3>Lista de Cursos</h3>

      {editId && (
        <div>
          <h5>Editando Curso</h5>

          <input value={titulo} onChange={(e) => setTitulo(e.target.value)} />
          <input value={instrutor} onChange={(e) => setInstrutor(e.target.value)} />
          <input value={carga} onChange={(e) => setCarga(e.target.value)} />
          <input value={valor} onChange={(e) => setValor(e.target.value)} />
          <input value={modalidade} onChange={(e) => setModalidade(e.target.value)} />
          <input type="date" value={data} onChange={(e) => setData(e.target.value)} />

          <button onClick={salvarEdicao}>Salvar edição</button>
        </div>
      )}

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Título</th>
            <th>Instrutor</th>
            <th>Horas</th>
            <th>Valor</th>
            <th>Modalidade</th>
            <th>Data</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {cursos.map((c) => (
            <tr key={c.id_curso}>
              <td>{c.id_curso}</td>
              <td>{c.titulo}</td>
              <td>{c.instrutor}</td>
              <td>{c.carga_horaria}</td>
              <td>{c.investimento}</td>
              <td>{c.modalidade}</td>
              <td>{c.data_inicio?.substring(0, 10)}</td>

              <td>
                <button onClick={() => editar(c)}>Editar</button>
                <button onClick={() => deletar(c.id_curso)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Cursos;