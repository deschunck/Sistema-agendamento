<template>
  <q-page class="bg-grey-2 flex flex-center column">
    <!-- BEM-VINDO-->
    <transition appear enter-active-class="fade-bemvindo">
      <div class="text-h2 text-weight-bold text-center q-mb-lg">Bem-vindo!</div>
    </transition>

    <!-- CARD LOGIN -->
    <q-card class="q-pa-lg shadow-3" style="width: 350px; border-radius: 16px">
      <div class="text-h5 text-weight-bold text-center q-mb-xs">Sistema de Agendamento</div>

      <div class="text-subtitle1 text-grey-7 text-center q-mb-md">
        Reserve salas de reunião com facilidade
      </div>

      <!-- Ícone -->
      <div class="flex flex-center q-mb-md">
        <q-icon name="event" size="60px" color="primary" />
      </div>

      <!-- Input -->
      <q-input v-model="nome" label="Seu nome" outlined dense color="primary" class="q-mb-md" />

      <!-- Botão -->
      <q-btn label="Entrar" color="primary" class="full-width" rounded unelevated @click="entrar" />
    </q-card>
  </q-page>
</template>

<script>
export default {
  data() {
    return {
      nome: '',
    }
  },
  methods: {
    entrar() {
      if (!this.nome) {
        this.$q.notify({
          type: 'negative',
          message: 'Digite seu nome',
        })
        return
      }

      localStorage.setItem('usuario', this.nome)
      this.$router.push('/salas')
    },
  },
}
</script>

<style>
.fade-bemvindo {
  animation: fadeInDown 1.8s ease;
}
</style>
