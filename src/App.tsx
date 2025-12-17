import React, { useState, useEffect } from 'react';
import './App.css';
import ConsultarPedido from './ConsultarPedido';
import Dashboard from './Dashboard';
import Relatorios from './Relatorios';

const CATALOGO_SERVICOS = [
  { nome: "", preco: "" },
  { nome: "Camisa Social", preco: "15.00" },
  { nome: "Calça Jeans", preco: "12.00" },
  { nome: "Terno Completo", preco: "35.00" },
  { nome: "Edredom Solteiro", preco: "30.00" },
  { nome: "Edredom Casal", preco: "45.00" },
  { nome: "Tapete (m²)", preco: "25.00" },
  { nome: "Cesto (até 5kg)", preco: "50.00" },
];

function App() {
  const [logado, setLogado] = useState(false);
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [erroLogin, setErroLogin] = useState("");
  const [telaAtual, setTelaAtual] = useState<'cadastro' | 'consulta' | 'dashboard' | 'relatorios'>('cadastro');
  const [pedidosRegistrados, setPedidosRegistrados] = useState<any[]>([]);
  const [cliente, setCliente] = useState("");
  const [telefone, setTelefone] = useState("");
  const estadoInicialItens = [
    { id: 1, tipo: "", servico: "", preco: "" },
    { id: 2, tipo: "", servico: "", preco: "" },
    { id: 3, tipo: "", servico: "", preco: "" },
    { id: 4, tipo: "", servico: "", preco: "" },
  ];
  const [itens, setItens] = useState(estadoInicialItens);

  useEffect(() => {
    const banco = localStorage.getItem("banco_pedidos");
    if (banco) setPedidosRegistrados(JSON.parse(banco));
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (usuario === "admin" && senha === "123") {
      setLogado(true);
      setErroLogin("");
    } else {
      setErroLogin("Credenciais inválidas.");
    }
  };

  const handleLogout = () => {
    setLogado(false);
    setUsuario("");
    setSenha("");
    setTelaAtual('cadastro');
  };

  const handleTelefone = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, "");
    if (val.length > 11) val = val.slice(0, 11);
    if (val.length > 2) val = val.replace(/^(\d{2})(\d)/g, "($1) $2");
    if (val.length > 7) val = val.replace(/(\d)(\d{4})$/, "$1-$2");
    setTelefone(val);
  };

  const handleChange = (index: number, campo: string, valor: string) => {
    if (campo === 'preco') {
      valor = valor.replace(/[^0-9.,]/g, '');
    }

    const novosItens = [...itens];
    // @ts-ignore
    novosItens[index][campo] = valor;
    setItens(novosItens);
  };

  const handleSelectServico = (index: number, nomeServico: string) => {
    const servicoEncontrado = CATALOGO_SERVICOS.find(s => s.nome === nomeServico);
    const novosItens = [...itens];
    novosItens[index].servico = nomeServico;
    
    if (servicoEncontrado && servicoEncontrado.preco) {
      novosItens[index].preco = servicoEncontrado.preco;
    }
    setItens(novosItens);
  };

  const totalFormulario = itens.reduce((acc, item) => {
    const valor = parseFloat(item.preco.replace(',', '.'));
    return acc + (isNaN(valor) ? 0 : valor);
  }, 0);

  const limparTudo = () => {
    setCliente(""); setTelefone(""); setItens(estadoInicialItens);
  };
  
  const salvarNovoPedido = () => {
    if (!cliente || !telefone) {
      alert("Preencha cliente e telefone!");
      return;
    }

    const itensValidos = itens.filter(i => i.servico.trim() !== "");
    if (itensValidos.length === 0) {
      alert("Adicione pelo menos um item!");
      return;
    }

    const novoPedido = {
      id: Date.now(),
      clienteNome: cliente,
      clienteTelefone: telefone,
      status: "Recebido",
      data: new Date().toLocaleDateString(),
      itens: itensValidos.map(i => `${i.servico} (${i.tipo || 'Padrão'})`),
      total: totalFormulario.toFixed(2)
    };

    const novaLista = [...pedidosRegistrados, novoPedido];
    setPedidosRegistrados(novaLista);
    localStorage.setItem("banco_pedidos", JSON.stringify(novaLista));
    
    alert("Pedido Salvo com Sucesso!");
    limparTudo();
  };

  const atualizarStatusPedido = (id: number, novoStatus: string) => {
    const novaLista = pedidosRegistrados.map(pedido => {
      if (pedido.id === id) return { ...pedido, status: novoStatus };
      return pedido;
    });
    setPedidosRegistrados(novaLista);
    localStorage.setItem("banco_pedidos", JSON.stringify(novaLista));
  };

  const excluirPedido = (id: number) => {
    const novaLista = pedidosRegistrados.filter(p => p.id !== id);
    setPedidosRegistrados(novaLista);
    localStorage.setItem("banco_pedidos", JSON.stringify(novaLista));
  };

  if (!logado) {
    return (
      <div className="main-wrapper">
        <div className="container-modelo login-box">
          <h2>Lavanderia System</h2>
          <form onSubmit={handleLogin}>
            <div className="campo"><label>Usuário:</label><input type="text" value={usuario} onChange={e => setUsuario(e.target.value)} placeholder="admin" autoFocus /></div>
            <div className="campo"><label>Senha:</label><input type="password" value={senha} onChange={e => setSenha(e.target.value)} placeholder="123" /></div>
            {erroLogin && <div className="msg-erro">{erroLogin}</div>}
            <button type="submit" className="btn-registrar" style={{width: '100%', marginTop: '10px'}}>Entrar</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="main-wrapper">
      <div className="container-modelo" style={{ maxWidth: telaAtual === 'dashboard' ? '800px' : '500px' }}>
        
        <div className="cabecalho-app">
          <h2>Lavanderia</h2>
          <div className="acoes-topo" style={{ flexWrap: 'wrap', gap: '5px' }}>
            <button onClick={() => setTelaAtual('cadastro')} className={`btn-link ${telaAtual === 'cadastro' ? 'ativo-bold' : ''}`}>Novo Pedido</button>
            <button onClick={() => setTelaAtual('dashboard')} className={`btn-link ${telaAtual === 'dashboard' ? 'ativo-bold' : ''}`}>Dashboard</button>
            <button onClick={() => setTelaAtual('relatorios')} className={`btn-link ${telaAtual === 'relatorios' ? 'ativo-bold' : ''}`}>Relatórios</button>
            <button onClick={() => setTelaAtual('consulta')} className={`btn-link ${telaAtual === 'consulta' ? 'ativo-bold' : ''}`}>Consultar</button>
            <span style={{color: '#ccc'}}>|</span>
            <button onClick={handleLogout} className="btn-link sair">Sair</button>
          </div>
        </div>

        <hr style={{ border: '0', borderTop: '1px solid #eee', margin: '10px 0 20px 0' }} />

        {telaAtual === 'cadastro' && (
          <>
            <div className="campo">
              <label>Cliente:</label>
              <input type="text" value={cliente} onChange={e => setCliente(e.target.value)} />
            </div>
            <div className="campo">
              <label>Telefone:</label>
              <input type="text" value={telefone} onChange={handleTelefone} placeholder="(DD) 99999-9999" />
            </div>

            <div className="campo-pecas">
              <label>Itens do Pedido:</label>
              <div className="tabela-arredondada">
                <div className="linha header">
                  <div className="col" style={{flex: 2}}>Serviço</div>
                  <div className="col">Obs/Tipo</div>
                  <div className="col">Preço</div>
                </div>
                {itens.map((item, index) => (
                  <div key={item.id} className="linha">
                    <div className="col" style={{flex: 2}}>
                      <select 
                        className="input-tabela" 
                        value={item.servico} 
                        onChange={(e) => handleSelectServico(index, e.target.value)}
                        style={{ color: 'black', backgroundColor: 'white', cursor: 'pointer' }}
                      >
                        {CATALOGO_SERVICOS.map(cat => (
                          <option key={cat.nome} value={cat.nome}>{cat.nome || "Selecione..."}</option>
                        ))}
                      </select>
                    </div>
                    <div className="col">
                      <input className="input-tabela" placeholder="" value={item.tipo} onChange={(e) => handleChange(index, 'tipo', e.target.value)} />
                    </div>
                    <div className="col">
                      <input className="input-tabela" value={item.preco} onChange={(e) => handleChange(index, 'preco', e.target.value)} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rodape">
              <div className="total-wrapper">
                <span className="label-total">Total:</span>
                <div className="linha-valor">R$ {totalFormulario.toFixed(2)}</div>
              </div>
              <button className="btn-registrar" onClick={salvarNovoPedido}>Confirmar Pedido</button>
            </div>
          </>
        )}

        {telaAtual === 'dashboard' && (
          <Dashboard 
            pedidos={pedidosRegistrados} 
            onAtualizarStatus={atualizarStatusPedido}
            onExcluir={excluirPedido}
          />
        )}

        {telaAtual === 'relatorios' && (
          <Relatorios pedidos={pedidosRegistrados} />
        )}

        {telaAtual === 'consulta' && (
          <ConsultarPedido />
        )}

      </div>
    </div>
  );
}

export default App;