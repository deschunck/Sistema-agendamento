const express = require('express')
const cors = require('cors')
const fs = require('fs')

const app = express()
app.use(cors())
app.use(express.json())

let agendamentos = JSON.parse(fs.readFileSync('agendamentos.json'))

// LISTAR
app.get('/agendamentos', (req, res) => {
  res.json(agendamentos)
})

// CRIAR
app.post('/agendamentos', (req, res) => {
  const novo = req.body

  if (!novo.inicio || !novo.fim) {
    return res.status(400).json({ erro: 'Dados inválidos' })
  }

  //NÃO DEIXA AGENDAR NO PASSADO inicio
  const agora = new Date()
  const inicio = new Date(novo.inicio)

if (inicio < agora) {
  return res.status(400).json({
    erro: 'Não é possível agendar no passado'
  })
}
  const fim = new Date(novo.fim)

//NÃO DEIXA AGENDAR NO PASSADO fim
if (fim <= inicio) {
  return res.status(400).json({
    erro: 'Horário inválido'
  })
}

  // VALIDAÇÃO DE CONFLITO!!!!!!!!
  const conflito = agendamentos.find((ag) => {
  const inicioNovo = new Date(novo.inicio)
  const fimNovo = new Date(novo.fim)
  const inicioExistente = new Date(ag.inicio)
  const fimExistente = new Date(ag.fim)

    return (
    ag.sala === novo.sala &&
    inicioNovo < fimExistente &&
    fimNovo > inicioExistente
    )
  })

  if (conflito) {
    return res.status(400).json({
      erro: 'Horário já reservado para essa sala'
    })
  }

  agendamentos.push({
    id: Date.now(),
    ...novo
  })

  fs.writeFileSync('agendamentos.json', JSON.stringify(agendamentos, null, 2))

  res.json({ sucesso: true })
})

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000')
})
// DELETE
app.delete('/agendamentos/:id', (req, res) => {
  const id = Number(req.params.id)

  agendamentos = agendamentos.filter(ag => ag.id !== id)

  // 💾 SALVA NO JSON
  fs.writeFileSync(
    'agendamentos.json',
    JSON.stringify(agendamentos, null, 2)
  )

  res.json({ sucesso: true })
})
