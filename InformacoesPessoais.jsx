function InformacoesPessoais() {
    const nomeCompleto = "Fernanda Batista";
    const idade = 20;
    const profissao = "Estudante";
    const estaAtivo = true;

    return (
        <div>
            <h2>Informacoes Pessoais:</h2>
            <p>Nome: {nomeCompleto}</p>
            <p>Idade: {idade}</p>

            {estaAtivo && <p>Profissao: {profissao}</p>}
        </div>
    );
}

export default InformacoesPessoais;