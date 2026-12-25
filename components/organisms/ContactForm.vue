<script setup lang="ts">
/** Mesaj hiçbir yere gönderilmez; form yalnızca akışı gösterir. */
const { withCompany = false } = defineProps<{ withCompany?: boolean }>()

const { values, errors, validate, reset } = useFormValidation({ company: '', name: '', email: '', message: '' }, {
  company: withCompany ? [required()] : [],
  name: [required(), maxLength(80)],
  email: [required(), validEmail],
  message: [required(), minLength(10), maxLength(1000)],
})
const sent = ref(false)
const messageId = useId()

function onSubmit() {
  if (!validate()) return
  reset()
  sent.value = true
}
</script>

<template>
  <form class="box stack form" novalidate @submit.prevent="onSubmit">
    <p class="note">Bu form bir denemedir; mesaj gönderilmez ve kaydedilmez.</p>
    <p v-if="sent" role="status"><strong>Teşekkürler! Form doğru dolduruldu (deneme).</strong></p>
    <FormField v-if="withCompany" v-model="values.company" label="Şirket adı" required :error="errors.company" />
    <FormField v-model="values.name" label="Ad soyad" required :error="errors.name" />
    <FormField v-model="values.email" label="E-posta" type="email" required :error="errors.email" />
    <div>
      <BaseLabel :for="messageId" required>Mesajın</BaseLabel>
      <BaseTextarea :id="messageId" v-model="values.message" :invalid="Boolean(errors.message)" />
      <p v-if="errors.message" class="form-error">{{ errors.message }}</p>
    </div>
    <div><BaseButton type="submit">Gönder</BaseButton></div>
  </form>
</template>

<style scoped>
.form {
  max-width: 560px;
  margin-top: 24px;
}

.note {
  margin: 0;
  font-size: 14px;
}
</style>
