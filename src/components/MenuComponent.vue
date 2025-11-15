<template>
  <nav class="navbar navbar-expand-lg bg-body-tertiary">
    <div class="container-fluid">
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarSupportedContent">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <router-link class="nav-link active" aria-current="page" to="/"
              >Home</router-link
            >
          </li>
          <li class="nav-item"></li>
          <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
              Equipos
            </a>

            <ul class="dropdown-menu">
              <li v-for="equipo in equipos" :key="equipo">
                <router-link
                  class="dropdown-item"
                  :to="'/equipo/' + equipo.idEquipo"
                  >{{ equipo.nombre }}</router-link
                >
              </li>
            </ul>
          </li>
          <li class="nav-item">
            <a class="nav-link disabled" aria-disabled="true">Disabled</a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
import ServiceFutbol from "@/services/serviceFutbol";
const service = new ServiceFutbol();
export default {
  name: "MenuComponent",
  data() {
    return {
      equipos: [],
    };
  },
  mounted() {
    service.getEquipos().then((response) => {
      this.equipos = response;
    });
  },
};
</script>

<style>
</style>