import axios from "axios";
import Global from "../Global";

export default class ServiceFutbol {
    constructor() {
        this.delayTime = false; // Cambiar a true para agregar delay de 5s
    }

    // Método mejorado con delay condicional
    getJugadoresEquipo(idEquipo) {
        let request = "api/jugadores/jugadoresequipos/" + idEquipo;
        let url = Global.urlApiEjemplos + request;
        
        const promise = new Promise((resolve) => {
            axios.get(url).then(response => {
                resolve(response.data);
            });
        });

        // Agregar delay si delayTime es true (equivalente a .pipe(delay(5000)) en Angular)
        if (this.delayTime) {
            return new Promise((resolve) => {
                setTimeout(() => {
                    promise.then(resolve);
                }, 5000);
            });
        }
        return promise;
    }

    // Método mejorado con delay condicional
    findEquipo(idEquipo) {
        let request = "api/equipos/" + idEquipo;
        let url = Global.urlApiEjemplos + request;
        
        const promise = new Promise((resolve) => {
            axios.get(url).then(response => {
                resolve(response.data);
            });
        });

        // Agregar delay si delayTime es true
        if (this.delayTime) {
            return new Promise((resolve) => {
                setTimeout(() => {
                    promise.then(resolve);
                }, 5000);
            });
        }
        return promise;
    }

    // Método combinado con Promise.all (equivalente a forkJoin en Angular)
    getDatosEquipo(idEquipo) {
        return Promise.all([
            this.findEquipo(idEquipo),
            this.getJugadoresEquipo(idEquipo)
        ]).then(([equipo, jugadores]) => {
            return {
                equipo: equipo,
                jugadores: jugadores
            };
        });
    }

    getEquipos() {
        return new Promise((resolve) => {
            let request = "api/equipos";
            let url = Global.urlApiEjemplos + request;
            axios.get(url).then(response => {
                resolve(response.data);
            });
        });
    }

    /* ======== MÉTODOS ANTIGUOS - REFERENCIA ========
    
    // Versión antigua sin delay
    // getJugadoresEquipo(idEquipo) {
    //     return new Promise(function(resolve){
    //         let request="api/jugadores/jugadoresequipos/" + idEquipo;
    //         let url=Global.urlApiEjemplos + request;
    //         axios.get(url).then(response=>{
    //             resolve(response.data)
    //         })
    //     })
    // }

    // Versión antigua que retornaba axios directamente (sin Promise)
    // getJugadoresEquipo(idEquipo) {
    //     let request="api/jugadores/jugadoresequipos/" + idEquipo;
    //     let url=Global.urlApiEjemplos + request;
    //     return axios.get(url);
    // }

    // Versión antigua con loadEquipo y loadJugadores por separado
    // loadEquipo() {
    //     const idEquipo = this.$route.params.idequipo;
    //     service.findEquipo(idEquipo).then((response) => {
    //         this.equipo = response;
    //     });
    // }
    // loadJugadores() {
    //     const idEquipo = this.$route.params.idequipo;
    //     service.getJugadoresEquipo(idEquipo).then((response) => {
    //         this.jugadores = response;
    //     });
    // }

    ======== FIN MÉTODOS ANTIGUOS ======== */

}
