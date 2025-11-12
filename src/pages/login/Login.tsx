import { useState } from "react"
import Home from "../home/Home";

function Login() {

  const [isLogged, setIsLogged] = useState(false);

  return (
    
    <>
    {
      isLogged? (

        <Home 
          titulo = "Título da Postagem 1"
          texto = "Texto da Postagem 1."
        />

      ): (

        <div>
          <h1>Componente Login</h1>
          <button onClick={() => setIsLogged(true)}>Entrar</button>
        </div>

      )
    }
    
    </>
  )
}

export default Login