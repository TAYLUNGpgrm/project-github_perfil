import { useState, useEffect } from "react";

const Formulario = () => {
    const [materiaA, setMateriaA] = useState(0);
    const [materiaB, setMateriaB] = useState(0);
    const [materiaC, setMateriaC] = useState(0);
    const [nome, setNome] = useState('');

    useEffect(() => {
        console.log("O nome mudou para: " + nome);
    }, [nome]);

    const renderizaResultado = () => {
        const soma = materiaA + materiaB + materiaC;
        const media = soma / 3;

        return media >= 7 
            ? <p>Olá {nome}, você foi aprovado! Média: {media.toFixed(1)}</p>
            : <p>Olá {nome}, você não foi aprovado. Média: {media.toFixed(1)}</p>;
    }

    return (
        <form>
            <input type="text" placeholder="Seu nome" onChange={e => setNome(e.target.value)} />
            <input type="number" placeholder="Nota A" onChange={e => setMateriaA(parseFloat(e.target.value) || 0)} />
            <input type="number" placeholder="Nota B" onChange={e => setMateriaB(parseFloat(e.target.value) || 0)} />
            <input type="number" placeholder="Nota C" onChange={e => setMateriaC(parseFloat(e.target.value) || 0)} />

            {renderizaResultado()}
        </form>
    )
}

export default Formulario;