import { useState } from "react";

export default function Home() {
  const [contador, setContador] = useState(0);

  function aumentar() {
    setContador(contador + 1);
  }

  function diminuir() {
    if (contador > 0) {
      setContador(contador - 1);
    }
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Contador: {contador}</h1>
      <button onClick={aumentar} style={{ marginRight: "10px" }}>
        Aumentar
      </button>
      <button onClick={diminuir}>
        Diminuir
      </button>
    </div>
  );
}