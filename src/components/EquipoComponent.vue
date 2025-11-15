<template>
    <div>
        <!-- Pantalla de carga -->
        <div v-if="loading" class="loading-container">
            <div class="spinner"></div>
            <p>Cargando datos...</p>
        </div>
        <div v-else>
            <h1>{{ equipo.nombre }}</h1>
            <ul v-if="equipo">
                <li>Ciudad: {{ equipo.nombre }}</li>
                <li>Estadio: {{ equipo.champions }} </li>
                <li><img :src="equipo.imagen" alt="" style="width:200px"></li>
            </ul>
            <ul v-for="jugador in jugadores" :key="jugador">
                <li>{{ jugador.nombre }}</li>
                <li><img :src="jugador.imagen" alt="" style="width:100px"></li>
            </ul>
        </div>
    </div>
</template>

<script>
import ServiceFutbol from "@/services/serviceFutbol";
const service = new ServiceFutbol();

export default {
    name: "EquipoComponent",
    data() {
        return {
            equipo: [],
            jugadores: [],
            loading: true, 
        };
    },
    mounted() {
        this.loadDatos();
    },
    methods: {
        loadDatos() {
            this.loading = true;
            const idEquipo = this.$route.params.idequipo;
            service.getDatosEquipo(idEquipo).then((datos) => {
                this.equipo = datos.equipo;
                this.jugadores = datos.jugadores;
                this.loading = false; 
            })
           
        },
        // loadEquipo() {
        //     const idEquipo = this.$route.params.idequipo;
        //     service.findEquipo(idEquipo).then((response) => {
        //         this.equipo = response;
        //     });
        // },
        // loadJugadores() {
        //     const idEquipo = this.$route.params.idequipo;
        //     service.getJugadoresEquipo(idEquipo).then((response) => {
        //         this.jugadores = response;
        //     });
        // },

    
    },
    watch:{
        '$route.params.idequipo' (nextVal,oldVal) {
            if(nextVal != oldVal) {
                this.loadDatos();
            }
        }
    }
};
</script>

<style scoped>
/* Estilos para la pantalla de carga */
.loading-container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 100vh;
}

.spinner {
    border: 4px solid #f3f3f3;
    border-top: 4px solid #3498db;
    border-radius: 50%;
    width: 40px;
    height: 40px;
    animation: spin 1s linear infinite;
    margin-bottom: 20px;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}

.loading-container p {
    font-size: 18px;
    color: #3498db;
    font-weight: bold;
}
</style>