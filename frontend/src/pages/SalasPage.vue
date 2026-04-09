<template>
  <q-page class="bg-grey-2 flex flex-center">
    <q-card class="q-pa-lg shadow-10" style="width: 400px; border-radius: 16px">
      <div class="text-h5 text-weight-bold text-center q-mb-sm">Painel Principal</div>

      <div class="text-subtitle1 text-grey-7 text-center q-mb-md">Crie ou gerencie seus agendamentos</div>

      <q-btn
        label="Agendar Reunião"
        icon="event"
        color="primary"
        class="full-width q-mb-md"
        rounded
        unelevated
        @click="$router.push('/calendario')"
      />

      <q-btn
        label="Ver Agendamentos"
        icon="list"
        color="secondary"
        class="full-width q-mb-md"
        rounded
        unelevated
        @click="$router.push('/agendamentos')"
      />
           <q-btn
        label="cancelar agendamentos"
        icon="delete"
        color="red"
        class="full-width q-mb-md"
        rounded
        unelevated
        @click="$router.push('/agendamentos')"
      />

      <q-btn
        label="Sair"
        icon="logout"
        color="negative"
        class="full-width"
        flat
        @click="$router.push('/')"
      />
    </q-card>
  </q-page>
</template>
