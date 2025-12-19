<template>
  <div class="Container">
    <div class="lista">
        <table>
        <thead>
            <tr >
                <th>Titulo</th>
                <th>Nombre</th>
                <th>Apellido</th>
                <th>Ciudad</th>
                <th>País</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="Candidato in arreglo" :key="Candidato.nombre">
                <td>{{ Candidato.titulo }}</td>
                <td>{{ Candidato.nombre }}</td>
                <td>{{ Candidato.apellido }}</td>
                <td>{{ Candidato.ciudad }}</td>
                <td>{{ Candidato.pais }}</td>
            </tr>
        </tbody>
    </table>
    </div>
  </div>
</template>

<script>
export default {
    props : {
        arreglo : Array
    }

}
</script>

<style>
    
    th, td{
        border: solid 1px blue;
        height: 30px;
        width: 50px;
    }
    th{
        color: blue;
    }
    td{
        color: rgb(0, 102, 255);
    }

</style>



