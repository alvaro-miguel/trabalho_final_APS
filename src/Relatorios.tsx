import React from 'react';

interface Pedido {
  status: string;
  total: string;
}

const Relatorios: React.FC<{ pedidos: Pedido[] }> = ({ pedidos }) => {
  
  const totalGeral = pedidos.reduce((acc, p) => acc + parseFloat(p.total), 0);
  const totalRecebido = pedidos
    .filter(p => p.status === 'Entregue' || p.status === 'Pronto')
    .reduce((acc, p) => acc + parseFloat(p.total), 0);
  const qtdPendentes = pedidos.filter(p => p.status !== 'Entregue').length;

  return (
    <div style={{ padding: '20px' }}>
      <h3>Relatórios Financeiros e Operacionais</h3>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>  
        <div style={styles.card}>
          <h4 style={{ margin: '0 0 10px 0', color: '#555' }}>Faturamento Total (Potencial)</h4>
          <span style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#007bff' }}>
            R$ {totalGeral.toFixed(2)}
          </span>
        </div>

        <div style={styles.card}>
          <h4 style={{ margin: '0 0 10px 0', color: '#555' }}>Receita Confirmada</h4>
          <span style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#28a745' }}>
            R$ {totalRecebido.toFixed(2)}
          </span>
          <p style={{ margin: 0, fontSize: '0.8rem', color: '#666' }}>(Pedidos Prontos ou Entregues)</p>
        </div>

        <div style={styles.card}>
          <h4 style={{ margin: '0 0 10px 0', color: '#555' }}>Pedidos Ativos</h4>
          <span style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#dc3545' }}>
            {qtdPendentes}
          </span>
          <p style={{ margin: 0, fontSize: '0.8rem', color: '#666' }}>Pedidos na fila</p>
        </div>

      </div>
    </div>
  );
};

const styles = {
  card: {
    flex: 1,
    minWidth: '200px',
    padding: '20px',
    borderRadius: '8px',
    backgroundColor: 'white',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    textAlign: 'center' as 'center'
  }
};

export default Relatorios;