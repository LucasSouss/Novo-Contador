import { useState } from "react";

export default function Contador() {
  const [inicio, setInicio] = useState("");
  const [fim, setFim] = useState("");
  const [passos, setPassos] = useState("");
  const [resultado, setResultado] = useState([]);

  function fazerConta() {
    const inicioNum = Number(inicio);
    const fimNum = Number(fim);
    const passosNum = Number(passos);

    if (inicioNum > fimNum) {
      return alert('ATENÇÃO!! \n "Inicio" deve ser menor que o "Fim".');
    }

    if (inicioNum == fimNum) {
      return alert(
        '  ATENÇÃO!!\n "Inicio" e "Fim" com valores iguais. \n  Inicio deve ser menor que o Fim.'
      );
    }

    if (passosNum == 0) {
      return alert(" ATENÇÃO!!\n Passo deve ser maior que 0. ");
    }

    if (inicio === "" || fim === "" || passos === "") {
      return alert("Todos os campos precisam estar preenchidos!");
    }

    let contagem = [];

    for (let i = inicioNum; i < fimNum; i += passosNum) {
      contagem.push(i);
      setResultado(contagem);
    }
  }

  const KeyEnter = (event) => {
    if (event.key === "Enter") {
      fazerConta();
      setInicio("");
      setFim("");
      setPassos("");
    }
  };

  return (
    <div className="container-main">
      <header className="header">
        <h1 className="title">🔢 Contador Inteligente</h1>
        <p className="subtitle">
          Conte de um número a outro com passos personalizados
        </p>
      </header>

      <div className="input-container">
        <div className="input-group">
          <label className="input-label">Inicio: </label>
          <input
            type="number"
            className="input-field"
            placeholder="Digite um número"
            value={inicio}
            onChange={(e) => setInicio(e.target.value)}
            onKeyDown={KeyEnter}
          />
          <span className="input-hint">Ex: 0, 1, 10</span>
        </div>
        <div className="input-group">
          <label className="input-label">Fim: </label>
          <input
            type="number"
            className="input-field"
            placeholder="Digite um número"
            value={fim}
            onChange={(e) => setFim(e.target.value)}
            onKeyDown={KeyEnter}
          />
          <span className="input-hint">Ex: 10, 20, 100</span>
        </div>
        <div className="input-group">
          <label className="input-label">Passos: </label>
          <input
            type="number"
            className="input-field"
            placeholder="Digite um número"
            value={passos}
            onChange={(e) => setPassos(e.target.value)}
            onKeyDown={KeyEnter}
          />
          <span className="input-hint">Ex: 1, 2, 5</span>
        </div>
      </div>

      <div className="button-container">
        <button
          className=" btt btt-primary"
          onClick={() => {
            fazerConta();
            setInicio("");
            setFim("");
            setPassos("");
          }}
        >
          <span className="btt-icon">▶️</span>
          Contar
        </button>

        {/* Limpar Tudo */}
        <button
          className="btt btt-secondary"
          onClick={() => {
            setResultado([]);
            setInicio("");
            setFim("");
            setPassos("");
          }}
        >
          <span className="btt-icon">🗑️</span>
          Limpar Tudo
        </button>
      </div>

      {/*Lógica da conta */}
      {resultado.length > 0 && (
        <div className="results-container">
          <div className="results-header">
            <h2 className="results-title">
              <span className="results-icon">📊</span>
              Resultado:
            </h2>
            <div className="results-info">
              <span className="info-bagde">Inicio: {inicio}</span>
              <span className="info-badge">Fim: {fim}</span>
              <span className="info-badge">Passo: {passos}</span>
              <span className="info-badge">
                Total: {resultado.length} números
              </span>
            </div>
          </div>

          <div className="numbers-container">
            {resultado.map((numero, index) => (
              <div key={index} className="number-card">
                {/* <span className="number-index">{index + 1}</span> */}
                <span className="number-value">{numero}</span>
                {index < resultado.length - 1 && (
                  <span className="number-arrow">→</span>
                )}
              </div>
            ))}
          </div>

          <div className="results-footer">
            <p className="sequence-text">
              Sequência completa:
              <span>
                {resultado.map((num, idx) => (
                  <span key={idx}>
                    {num}
                    {idx < resultado.length - 1 ? "→" : ""}
                  </span>
                ))}
              </span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
