<template>
  <q-page class="bg-grey-2 flex flex-center">
    <q-card class="q-pa-lg shadow-3" style="width: 500px; border-radius: 16px">
      <!-- Voltar -->
      <q-btn icon="arrow_back" flat @click="$router.push('/salas')" />

      <!-- Título -->
      <div class="text-h5 text-weight-bold q-mt-sm">Agendamentos</div>

      <div class="text-subtitle2 text-grey-7 q-mb-md">Visualize e gerencie suas reservas</div>

      <!-- Lista -->
      <div v-for="(lista, sala) in agendamentosPorSala" :key="sala" class="q-mb-md">
        <div class="text-subtitle1 text-weight-bold q-mb-sm">
          {{ sala }}
        </div>

        <div v-if="lista.length">
          <q-card v-for="ag in lista" :key="ag.id" class="q-pa-sm q-mb-sm bg-grey-1">
            <div class="text-body2">{{ formatarData(ag.inicio) }} → {{ formatarData(ag.fim) }}</div>

            <div class="text-caption text-grey">
              <span v-if="ag.usuario === usuarioLogado">(Você)</span>
              <span v-else>(Reservado)</span>
            </div>

            <q-btn
              v-if="ag.usuario === usuarioLogado"
              flat
              dense
              icon="delete"
              color="negative"
              @click="cancelar(ag.id, ag.usuario)"
            />
          </q-card>
        </div>

        <div v-else class="text-grey">Nenhum agendamento</div>
      </div>
    </q-card>
  </q-page>
</template>

<script>
import axios from 'axios'

export default {
  data() {
    return {
      usuarioLogado: '',
      agendamentos: [],
    }
  },

  computed: {
    agendamentosPorSala() {
      const salas = ['Sala 1', 'Sala 2', 'Sala 3']

      let resultado = {}

      salas.forEach((sala) => {
        resultado[sala] = this.agendamentos.filter((ag) => ag.sala === sala)
      })

      return resultado
    },
  },

  mounted() {
    this.carregar()
  },

  methods: {
    async carregar() {
      const res = await axios.get('http://localhost:3000/agendamentos')
      this.agendamentos = res.data
      this.usuarioLogado = localStorage.getItem('usuario')
    },

    formatarData(dataISO) {
      if (!dataISO) return ''

      // Corrige formato (troca / por -)
      const dataCorrigida = dataISO.replace(/\//g, '-')

      const data = new Date(dataCorrigida)

      const dia = String(data.getDate()).padStart(2, '0')
      const mes = String(data.getMonth() + 1).padStart(2, '0')
      const ano = data.getFullYear()

      const hora = String(data.getHours()).padStart(2, '0')
      const minuto = String(data.getMinutes()).padStart(2, '0')

      return `${dia}/${mes}/${ano} ${hora}:${minuto}`
    },

    //CANCELAR
    async cancelar(id, usuario) {
      const usuarioAtual = localStorage.getItem('usuario')

      if (usuario !== usuarioAtual) {
        this.$q.notify({
          type: 'negative',
          message: 'Você não pode cancelar esse agendamento',
        })
        return
      }

      await axios.delete(`http://localhost:3000/agendamentos/${id}`)

      this.$q.notify({
        type: 'positive',
        message: 'Agendamento cancelado',
      })

      this.carregar()
    },
  },
}
</script>
