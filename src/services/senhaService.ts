export default function gerarSenha(){
    let senha: string = ''; 
    let alfabeto: string = 'sophiavb123456789@#$%&*'; 
    const TAM: number = 8;

    /* Gerar a senha: */
    for ( let i = 0; i< TAM; i++){
        senha = senha + alfabeto.charAt(Math.floor(Math.random() * alfabeto.length))
    }
    
    console.log ("SENHA: ", senha); /* Escreve no terminal: */
    return senha;

}
