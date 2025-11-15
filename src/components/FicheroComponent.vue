<template>
  <div>
    <h3>Subir Imagen</h3>
  
    <form v-on:submit.prevent="subirArchivo">
      <label>Seleccionar fichero</label>

      <input type="file" @change="onFileSelected" class="form-control" />
      <br />
      <button class="btn btn-info" type="submit">Subir fichero</button>
    </form>

    <h4 style="color: green" v-if="mensaje">{{ mensaje }}</h4>
  </div>
</template>

<script>
import ServiceFiles from "../services/serviceFiles.js";
const service = new ServiceFiles();

export default {
  name: "FicheroComponent",
  data() {
    return {
      selectedFile: null,
      mensaje: "",
     
    };
  },
  methods: {
    onFileSelected(event) {
      const input = event.target;
      this.selectedFile = input.files && input.files[0] ? input.files[0] : null;
    },

    subirArchivo() {
      this.mensaje = "";
      this.error = "";

      if (!this.selectedFile) {
        this.error = "Selecciona un fichero antes de subir.";
        return;
      }

      service.uploadFile(this.selectedFile)
        .then(() => {        
          this.mensaje = "Archivo subido correctamente.";
        })
       ;
    }
  },
  mounted() {
   
  }
};
</script>

<style scoped>
.upload-container {
  padding: 10px;
}
</style>
