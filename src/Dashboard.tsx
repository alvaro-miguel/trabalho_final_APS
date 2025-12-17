import React from 'react';

interface Pedido {
  id: number;
  clienteNome: string;
  clienteTelefone: string;
  status: string;
  data: string;
  itens: string[];
  total: string;
}

interface DashboardProps {
  pedidos: Pedido[];
  onAtualizarStatus: (id: number, novoStatus: string) => void;
  onExcluir: (id: number) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ pedidos, onAtualizarStatus, onExcluir }) => {
  
  const getCorStatus = (status: string) => {
    switch (status) {
      case 'Recebido': return '#ffc107'; 
      case 'Lavando': return '#17a2b8'; 
      case 'Passando': return '#6f42c1'; 
      case 'Pronto': return '#28a745'; 
      case 'Entregue': return '#6c757d'; 
      default: return '#000';
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h3>Painel de Controle (Fila de Pedidos)</h3>
      
      {pedidos.length === 0 ? (
        <p>Nenhum pedido registrado no sistema.</p>
      ) : (
        <div style={{ display: 'grid', gap: '15px' }}>
          {pedidos.map((pedido) => (
            <div key={pedido.id} style={{ 
              border: '1px solid #ccc', borderRadius: '8px', padding: '15px',
              backgroundColor: '#fff', boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <strong style={{ fontSize: '1.1rem' }}>#{pedido.id} - {pedido.clienteNome}</strong>
                <span style={{ fontSize: '0.9rem', color: '#666' }}>{pedido.data}</span>
              </div>

              <div style={{ display: 'flex', gap: '20px', fontSize: '0.9rem', marginBottom: '10px' }}>
                <span>📞 {pedido.clienteTelefone}</span>
                <span>💰 R$ {pedido.total}</span>
              </div>

              <div style={{ background: '#f8f9fa', padding: '8px', borderRadius: '4px', marginBottom: '10px' }}>
                <small>Itens: {pedido.itens.join(', ')}</small>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #eee', paddingTop: '10px' }}>
                
                <div>
                  <label style={{ marginRight: '5px', fontSize: '0.8rem' }}>Status:</label>
                  <select 
                    value={pedido.status} 
                    onChange={(e) => onAtualizarStatus(pedido.id, e.target.value)}
                    style={{ 
                      padding: '5px', borderRadius: '4px', fontWeight: 'bold',
                      color: 'white', backgroundColor: getCorStatus(pedido.status)
                    }}
                  >
                    <option value="Recebido">Recebido</option>
                    <option value="Lavando">Lavando</option>
                    <option value="Passando">Passando</option>
                    <option value="Pronto">Pronto</option>
                    <option value="Entregue">Entregue</option>
                  </select>
                </div>

                <button 
                  onClick={() => { if(window.confirm('Excluir este pedido permanentemente?')) onExcluir(pedido.id) }}
                  style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.8rem' }}
                >
                  ❌ Excluir
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;