<template>
  <q-page class="bg-grey-2 flex flex-center">
    <q-card class="q-pa-lg shadow-3" style="width: 500px; border-radius: 16px">
      <!-- Voltar -->
      <q-btn icon="arrow_back" flat @click="$router.push('/salas')" />

      <!-- Título -->
      <div class="text-h5 text-weight-bold q-mt-sm">Agendamento de Sala</div>

      <div class="text-subtitle2 text-grey-7 q-mb-md">
        Escolha uma sala, data e horário disponível
      </div>

      <!-- Sala -->
      <q-select
        v-model="sala"
        :options="salas"
        label="Escolha a sala"
        outlined
        dense
        standout
        class="q-mb-md"
      />

      <!-- Data -->
      <div class="flex flex-center q-mb-md">
        <q-date
          v-model="dataSelecionada"
          :options="bloquearPassado"
          color="primary"
          bordered
          today-btn
        />
      </div>

      <!-- Data inválida -->
      <div v-if="dataInvalida" class="text-negative q-mt-md">
        Data inválida (não é possível agendar no passado)
      </div>

      <!-- Horários -->
      <div v-if="horarios.length && !dataInvalida">
        <div class="text-h6 q-mb-sm">Horários disponíveis</div>

        <div class="row q-col-gutter-sm">
          <div v-for="h in horarios" :key="h" class="col-4">
            <q-btn
              :label="h"
              :color="ocupado(h) ? 'grey-5' : 'primary'"
              :text-color="ocupado(h) ? 'dark' : 'white'"
              unelevated
              rounded
              class="full-width q-py-sm"
              :disable="ocupado(h)"
              @click="agendar(h)"
            />
          </div>
        </div>
      </div>
    </q-card>
  </q-page>
</template>

<script>
import axios from 'axios'

export default {
  data() {
    return {
      sala: '',
      salas: ['Sala 1', 'Sala 2', 'Sala 3'],
      dataSelecionada: '',
      agendamentos: [],
    }
  },

  computed: {
    horarios() {
      if (!this.dataSelecionada || !this.sala) return []

      let lista = []
      let inicio = 8
      let fim = 18

      const agora = new Date()
      const hoje = agora.toLocaleDateString('sv-SE')
      const dataSelecionadaFormatada = String(this.dataSelecionada).replace(/\//g, '-')

      for (let h = inicio; h < fim; h++) {
        let hora1 = `${h.toString().padStart(2, '0')}:00`
        let hora2 = `${h.toString().padStart(2, '0')}:30`

        //Se for hoje, filtra horários passados
        if (dataSelecionadaFormatada === hoje) {
          const horaAtual = agora.getHours()
          const minutoAtual = agora.getMinutes()
          //------------------------
          if (h < horaAtual || (h === horaAtual && minutoAtual >= 30)) {
            // pula horários passados
          } else {
            lista.push(hora1)
            lista.push(hora2)
          }
        } else {
          lista.push(hora1)
          lista.push(hora2)
        }
      }

      return lista
    },

    dataInvalida() {
      if (!this.dataSelecionada) return false

      const hoje = new Date().toLocaleDateString('sv-SE')
      const data = String(this.dataSelecionada).replace(/\//g, '-')

      return data < hoje
    },
  },

  methods: {
    bloquearPassado(date) {
      const hoje = new Date().toLocaleDateString('sv-SE')
      const data = String(date).replace(/\//g, '-')

      return data >= hoje
    },

    ocupado(horario) {
      return this.agendamentos.some((ag) => {
        return (
          ag.sala === this.sala &&
          ag.inicio.startsWith(this.dataSelecionada) &&
          ag.inicio.includes(horario)
        )
      })
    },

    async agendar(horario) {
      const inicio = `${this.dataSelecionada}T${horario}`
      const fimHora = parseInt(horario.split(':')[0]) + (horario.includes('30') ? 1 : 0)
      const fimMin = horario.includes('30') ? '00' : '30'

      const fim = `${this.dataSelecionada}T${fimHora.toString().padStart(2, '0')}:${fimMin}`

      await axios.post('http://localhost:3000/agendamentos', {
        sala: this.sala,
        inicio,
        fim,
        usuario: localStorage.getItem('usuario'),
      })

      this.$q.notify({
        type: 'positive',
        message: 'Agendado com sucesso!',
      })

      this.carregar()
    },

    async carregar() {
      const res = await axios.get('http://localhost:3000/agendamentos')
      this.agendamentos = res.data
    },
  },

  mounted() {
    this.carregar()
  },
}
</script>
