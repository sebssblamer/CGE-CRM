<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

function goCustomers() {
  router.push("/customers");
}

function goOrders() {
  router.push("/orders");
}
</script>

<template>

  <h1>CRM Dashboard</h1>

  <div style="margin-top:20px">

    <button @click="goCustomers">
      Customers Module
    </button>

    <button @click="goOrders" style="margin-left:10px">
      Orders Module
    </button>

  </div>

</template>