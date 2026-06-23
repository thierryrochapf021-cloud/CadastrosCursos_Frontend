import { useState } from "react";
import axios from "axios";

function CadastroCurso() {
  const [titulo, setTitulo] = useState("");
  const [instrutor, setInstrutor] = useState("");
  const [carga, setCarga] = useState("");
  const [valor, setValor] = useState("");
  const [modalidade, setModalidade] = useState("");
  const [data, setData] = useState("");

  const salvar = async () => {
    await axios.post("http://localhost:3002/cursos", {
      titulo,
      instrutor,
      carga_horaria: carga,
      investimento: valor,
      modalidade,
      data_inicio: data
    });

    setTitulo("");
    setInstrutor("");
    setCarga("");
    setValor("");
    setModalidade("");
    setData("");

    alert("Curso cadastrado com sucesso!");
  };

  return (
    <div>
      <h3>Cadastro de Curso</h3>

      <input placeholder="Título" value={titulo} onChange={(e) => setTitulo(e.target.value)} />
      <input placeholder="Instrutor" value={instrutor} onChange={(e) => setInstrutor(e.target.value)} />
      <input placeholder="Carga Horária" value={carga} onChange={(e) => setCarga(e.target.value)} />
      <input placeholder="Valor" value={valor} onChange={(e) => setValor(e.target.value)} />
      <input placeholder="Modalidade" value={modalidade} onChange={(e) => setModalidade(e.target.value)} />
      <input type="date" value={data} onChange={(e) => setData(e.target.value)} />

      <button onClick={salvar}>Cadastrar</button>
    </div>
  );
}

export default CadastroCurso;