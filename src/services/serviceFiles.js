
import axios from "axios";
import Global from "../Global.js";

const url = Global.urlApiFile;

export default class ServiceFiles {
  async uploadFile(file) {
    const base64 = await this.readFileAsBase64(file);

  const body = {
    Filename: file.name,
    FileContent: base64,
  };

  return axios.post(url + "api/testingfiles", body);
}

 readFileAsBase64(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();

    reader.onload = () => {
      const result = reader.result;
      const base64 = result.includes(",") ? result.split(",")[1] : result;
      resolve(base64);
    };


    reader.readAsDataURL(file);
  });
}
}