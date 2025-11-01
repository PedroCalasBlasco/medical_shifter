<template>
  <v-app>
    <header>
      <div class="wrapper">
        <nav>
          <RouterLink to="/">Home</RouterLink>
          <v-btn color="error" @click="logout">Cerrar sesión</v-btn>
        </nav>
      </div>
    </header>

    <v-main>
      <RouterView />
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { RouterLink, RouterView } from "vue-router";

import { useRouter } from "vue-router";
const router = useRouter();

function logout() {
  localStorage.removeItem("auth");
  router.push("/login");
}
</script>

<style scoped>
.wrapper {
  padding: 16px;
  background: #eee;
}
</style>