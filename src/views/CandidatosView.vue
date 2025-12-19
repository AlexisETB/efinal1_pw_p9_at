<template>
  <div class="principal">
    <div class="Form">
        <Formulario :candidatos="candidatos" />
    </div>
    <div class="lista">
        <Lista :arreglo="candidatos"/>
    </div>

  </div>
</template>

<script>
import Formulario from '@/components/Formulario.vue';
import Lista from '@/components/Lista.vue';

export default {
    data() {
        return {
            candidatos: []
        }
    },  
    components: {
     Formulario,
     Lista
    }

}
</script>

<style>
.principal {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
}
.form {
    margin-bottom: 20px;
}
.lista {
    margin-top: 20px;
}

</style>

