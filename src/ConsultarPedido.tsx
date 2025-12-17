import React, { useState, useEffect } from 'react';

interface Pedido {
  id: number;
  clienteNome: string;
  clienteTelefone: string;
  status: string;
  itens: string[];
}

const ConsultarPedido: React.FC = () => {
  const [termoBusca, setTermoBusca] = useState('');
  const [pedidoEncontrado, setPedidoEncontrado] = useState<Pedido | null>(null);
  const [mostrarPopupErro, setMostrarPopupErro] = useState(false);
  const [todosPedidos, setTodosPedidos] = useState<Pedido[]>([]);

  useEffect(() => {
    const dadosMock: Pedido[] = [
      { id: 101, clienteNome: "Maria Silva", clienteTelefone: "999991234", status: "Pronto", itens: ["Lavagem Seca"] },
      { id: 102, clienteNome: "João Souza", clienteTelefone: "988885678", status: "Em Processo", itens: ["Passadoria"] }
    ];

    const dadosReaisString = localStorage.getItem("banco_pedidos");
    const dadosReais = dadosReaisString ? JSON.parse(dadosReaisString) : [];

    setTodosPedidos([...dadosMock, ...dadosReais]);
  }, []);

  const realizarBusca = () => {
    setPedidoEncontrado(null);
    setMostrarPopupErro(false);

    if (!termoBusca.trim()) return;

    const resultado = todosPedidos.find((pedido) => {
      const nomeMatch = pedido.clienteNome.toLowerCase().includes(termoBusca.toLowerCase());
      const telefoneLimpoBusca = termoBusca.replace(/\D/g, "");
      const telefoneLimpoPedido = pedido.clienteTelefone.replace(/\D/g, "");
      const telefoneMatch = telefoneLimpoBusca.length > 4 && telefoneLimpoPedido.includes(telefoneLimpoBusca);
      return nomeMatch || telefoneMatch;
    });

    if (resultado) {
      setPedidoEncontrado(resultado);
    } else {
      setMostrarPopupErro(true);
    }
  };
  
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', border: '1px solid #ddd', borderRadius: '8px', marginTop: '10px' }}>
      <h3>Consultar Situação do Pedido</h3>

      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Nome ou Telefone (apenas números)"
          value={termoBusca}
          onChange={(e) => setTermoBusca(e.target.value)}
          style={{ padding: '10px', width: '250px', marginRight: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <button 
            onClick={realizarBusca} 
            style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}
        >
          Consultar
        </button>
      </div>

      {pedidoEncontrado && (
        <div style={{ backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '8px', borderLeft: '5px solid green' }}>
          <h4 style={{marginTop: 0}}>Pedido #{pedidoEncontrado.id}</h4>
          <p><strong>Cliente:</strong> {pedidoEncontrado.clienteNome}</p>
          <p><strong>Telefone:</strong> {pedidoEncontrado.clienteTelefone}</p>
          <p><strong>Status:</strong> <span style={{ color: 'green', fontWeight: 'bold', textTransform: 'uppercase' }}>{pedidoEncontrado.status}</span></p>
          <p><strong>Itens:</strong></p>
          <ul>
            {pedidoEncontrado.itens.map((item, idx) => <li key={idx}>{item}</li>)}
          </ul>
        </div>
      )}

      {mostrarPopupErro && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <h3 style={{ color: '#d9534f', marginTop: 0 }}>Pedido não encontrado</h3>
            <p>Não encontramos registros para: <strong>{termoBusca}</strong></p>
            <button onClick={() => setMostrarPopupErro(false)} style={styles.closeButton}>Fechar</button>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed' as 'fixed', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000,
  },
  modal: {
    backgroundColor: 'white', padding: '25px', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.3)', textAlign: 'center' as 'center', minWidth: '300px',
  },
  closeButton: {
    marginTop: '15px', padding: '8px 20px', backgroundColor: '#555', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer',
  }
};

export default ConsultarPedido;