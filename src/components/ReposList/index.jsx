import { useEffect, useState } from "react";
import styles from './ReposList.module.css'

const ReposList = ({ nomeUsuario }) => {
    const [repos, setRepos] = useState([]);
    // 1. Criamos o estado para controlar se está carregando ou não
    const [estaCarregando, setEstaCarregando] = useState(true);

    useEffect(() => {
        // Toda vez que a busca começa, definimos como true
        setEstaCarregando(true);

        fetch(`https://api.github.com/users/${nomeUsuario}/repos`)
            .then(res => res.json())
            .then(resJson => {
                // Simulando o delay de 3 segundos que o professor usou
                setTimeout(() => {
                    setEstaCarregando(false); // 2. Desliga o carregamento
                    setRepos(resJson);
                }, 3000);
            });
    }, [nomeUsuario]);

    return (
        <div className="container">
            {/* 3. Lógica de Feedback: Se estiver carregando, mostra o H1. Senão, mostra a lista. */}
            {estaCarregando ? (
                <h1 style={{ marginTop: '20px' }}>Carregando...</h1>
            ) : (
                <ul className={styles.list}>
                    {repos.map(repositorio => (
                        <li className={styles.listItem} key={repositorio.id}>
                            <div className={styles.itemName}>
                                <b>Nome:</b> {repositorio.name} <br />
                            </div>
                            <div className={styles.itemLanguage}>
                                <b>Linguagem:</b> {repositorio.language || 'Não definida'} <br />
                            </div>
                            <a className={styles.itemLink} target="_blank" rel="noreferrer" href={repositorio.html_url}>Visitar no GitHub</a>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default ReposList;