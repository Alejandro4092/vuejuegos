import { createWebHistory, createRouter } from "vue-router";
import HomeComponent from './components/HomeComponent.vue';
import EquipoComponent from './components/EquipoComponent.vue';


const myRoutes = [
    { path: '/',component:HomeComponent  },
  { path: '/equipo/:idequipo',component:EquipoComponent  },

   


];
const router = createRouter({
    history: createWebHistory(),
    routes: myRoutes
});
export default router;