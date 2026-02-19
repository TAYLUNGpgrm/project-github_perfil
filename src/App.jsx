import { useState } from "react";

import Perfil from "./components/Perfil";
import Formulario from "./components/Formulario";
import ReposList from "./components/ReposList";

function App() {
  const [formularioEstaVisivel, setFormularioEstaVisivel] = useState(true);
  
  // 1. Este estado armazena o que o usuário está digitando (em tempo real)
  const [nomeUsuarioInput, setNomeUsuarioInput] = useState('');
  
  // 2. Este estado só muda quando clicamos no botão "Pesquisar"
  const [nomeUsuarioParaBuscar, setNomeUsuarioParaBuscar] = useState('');

  return (
    <div className="container">
      {/* Campo de entrada de texto */}
      <input 
        type="text" 
        placeholder="Digite o usuário..."
        onChange={(e) => setNomeUsuarioInput(e.target.value)} 
      />
      
      {/* Botão que "dispara" a busca de fato */}
      <button 
        onClick={() => setNomeUsuarioParaBuscar(nomeUsuarioInput)} 
        type="button"
      >
        Pesquisar
      </button>

      {/* 3. A lógica de exibição agora depende do nome confirmado (nomeUsuarioParaBuscar) */}
      {nomeUsuarioParaBuscar.length > 4 && (
        <>
          <Perfil nomeUsuario={nomeUsuarioParaBuscar} />
          <ReposList nomeUsuario={nomeUsuarioParaBuscar} />
        </>
      )}

      <hr />

      <button onClick={() => setFormularioEstaVisivel(!formularioEstaVisivel)} type="button">
        {formularioEstaVisivel ? 'Ocultar Formulário' : 'Exibir Formulário'}
      </button>

      {formularioEstaVisivel && <Formulario />}
    </div>
  )
}

export default App;