let resposta = document.getElementById('resposta')
let btn_cadastrar = document.getElementById('btn_cadastrar')

btn_cadastrar.addEventListener('click', (e)=>{
    e.preventDefault()

    let nome = document.getElementById('nome').value
    let marca = document.getElementById('marca').value
    let porte = document.getElementById('porte').value
    let ano_fab = Number(document.getElementById('ano_fab').value)
    let preco_custo = Number(document.getElementById('preco_custo').value)

    const valores = {
        nome: nome,
        marca: marca,
        porte: porte,
        ano_fab: ano_fab,
        preco_custo: preco_custo
    }

    fetch('http://localhost:3000/maquinario',{
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(valores)
    })

    .then(res => res.json())
    
    .then(dados =>{
        resposta.innerHTML = ''
        resposta.innerHTML += dados.message
    })
})