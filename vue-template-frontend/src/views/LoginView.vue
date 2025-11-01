<template>
    <v-container fluid class="pa-0 fill-height">
      <v-row class="fill-height no-gutters">
        
        <!-- Lado izquierdo: imagen con degradado -->
        <v-col
          cols="12"
          md="6"
          class="login-left d-flex flex-column justify-center align-center"
          style="flex: 6"
        >
          <div class="overlay">
            <h1 class="white--text title">Bienvenido</h1>
            <p class="white--text subtitle"></p>
          </div>
        </v-col>

        <!-- Lado derecho: formulario -->
        <v-col
          cols="12"
          md="6"
          class="login-right d-flex flex-column justify-center align-center"
          style="flex: 4"
        >
          <v-card class="pa-6 w-100" style="max-width: 600px;" outlined>
            <v-card-title class="text-h5">Login</v-card-title>
            <v-card-text>
              <v-form @submit.prevent="login">
                <v-text-field
                  v-model="username"
                  label="Usuario"
                  outlined
                  required
                ></v-text-field>

                <v-text-field
                  v-model="password"
                  label="Contraseña"
                  type="password"
                  outlined
                  required
                ></v-text-field>

                <v-btn type="submit" color="primary" block class="mt-4">
                  Entrar
                </v-btn>
              </v-form>
            </v-card-text>
          </v-card>
        </v-col>

      </v-row>
    </v-container>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const username = ref("");
const password = ref("");

function login() {
  if (username.value && password.value) {
    localStorage.setItem("auth", "true");
    router.push("/");
  } else {
    alert("Debes completar todos los campos");
  }
}
</script>

<style scoped>
.fill-height {
  height: 100vh;
}

/* IZQUIERDA - imagen con degradado animado */
.login-left {
  position: relative;
  background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
  background-size: 400% 400%;
  animation: gradientBG 15s ease infinite;
  display: flex;
  align-items: center;
  justify-content: center;
}

@keyframes gradientBG {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.overlay {
  background: rgba(0, 0, 0, 0.4);
  padding: 40px;
  text-align: center;
  border-radius: 8px;
}

.title {
  font-size: 2.8rem;
  font-weight: bold;
}

.subtitle {
  font-size: 1.2rem;
  margin-top: 12px;
}

/* DERECHA - formulario centrado */
.login-right {
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>

