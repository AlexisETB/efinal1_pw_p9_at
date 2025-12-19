<template>
<div class="principal-container">
        <div class="fotografia-container">
            <h2>Fotografía</h2>
            <div class="fotografia-box">
                <img :src="srcFoto" alt="">
            </div>        
        </div>
        <div class="formulario-container">
            <form action="">
                <label for="id_titulo">Titulo:</label>
                <input id="id_titulo" type="text" v-model="titulo">
                <label for="id_name">Nombre:</label>
                <input id="id_name" type="text" v-model="name">
                <label for="id_apellido">Apellido:</label>
                <input id="id_apellido" type="text" v-model="apellido">
                <label for="id_atributo5">Atributo 5:</label>
                <input id="id_atributo5" type="text" v-model="atributo5">
                <label for="id_atributo6">Atributo 6:</label>
                <input id="id_atributo6" type="text" v-model="atributo6">
            </form>
        </div>
        <div class="button-form">
            <button @click="buscar">Buscar</button>
            <button @click="guardar">Agregar</button>
        </div>
    </div>
  
</template>

<script>
import { getRandomUser } from '@/clients/randomClient';

export default {
    data() {
        return {
            titulo: '',
            name: '',
            apellido: '',
            atributo5: '',
            atributo6: '',
            srcFoto: ''
        }
    },  
    props: {
        candidatos: Array
    },
    methods: {
        async buscar(){
            const response = await getRandomUser();
            this.srcFoto = response.results[0].picture.large;
            this.name = response.results[0].name.first;
            this.apellido = response.results[0].name.last;
            this.titulo = response.results[0].name.title;
            this.atributo5 = response.results[0].location.city;
            this.atributo6 = response.results[0].location.country;
        },

        guardar(){
            const nuevoCandidato = {
                titulo: this.titulo,
                nombre: this.name,
                apellido: this.apellido,
                ciudad: this.atributo5,
                pais: this.atributo6
            };

            this.candidatos.push(nuevoCandidato);
        }
    }
}
</script>

<style>
    .principal-container{
        display: flex;
        align-content: center;
        justify-content: center;
        flex-direction: column;
        border: solid 1px blue;
        border-radius: 10px;
        color: blue;
        width: 300px;
        padding: 10px;
        margin: 10px;

    }
    .fotografia-container{
        display: flex;
        margin: 20px;
    }
    .fotografia-box{
        margin : 20px;
    }
    .fotografia-box img {
    width: 100px;
    height: 115px;
    border: 1px solid blue;
    border-radius: 5px;
}
.formulario-container{
    margin: 20px;
}
form {
    display: flex;
    flex-direction: column;
}

label {
    font-weight: bold;
    margin-bottom: 5px;
}
input{
    margin-bottom: 10px;
    color: blue;
    border: solid 1px blue;
    border-radius: 5px;
    height: 30px;
}

.button-form {
    display: flex;
    gap: 20px;
    height: 30px;
    width: 60px;
    margin-left: 80px;
}

button {
    border: none;
    border-radius: 5px;
    background-color: blue;
    color: white;
    cursor: pointer;
}

</style>


