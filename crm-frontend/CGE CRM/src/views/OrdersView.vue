<script setup>
import { ref, onMounted } from "vue";
import {
  getOrders,
  createOrder,
  updateOrder,
  getCustomers
} from "../api/api";

const orders = ref([]);
const customers = ref([]);

const customerId = ref("");
const total = ref("");
const status = ref("pending");
const notasInternas = ref("");

async function loadOrders() {
  orders.value = await getOrders();
}

async function loadCustomers() {
  customers.value = await getCustomers();
}

async function addOrder() {

  await createOrder({
    customerId: Number(customerId.value),
    total: Number(total.value),
    status: status.value,
    notasInternas: notasInternas.value
  });

  customerId.value = "";
  total.value = "";
  notasInternas.value = "";

  await loadOrders();
}

async function changeStatus(order, newStatus) {

  await updateOrder(order.id, {
    status: newStatus
  });

  await loadOrders();
}

async function updateNotes(order, notes) {

  await updateOrder(order.id, {
    notasInternas: notes
  });

  await loadOrders();
}

onMounted(async () => {
  await loadCustomers();
  await loadOrders();
});
</script>

<template>

<div class="max-w-5xl mx-auto p-6">

  <h1 class="text-3xl font-bold mb-6">
    Orders Module
  </h1>

  <!-- CREATE ORDER -->

  <div class="bg-white shadow rounded-xl p-6 mb-8">

    <h2 class="text-xl font-semibold mb-4">
      Crear Orden
    </h2>

    <div class="grid grid-cols-3 gap-4">

      <select
        v-model="customerId"
        class="border rounded p-2"
      >
        <option disabled value="">Select Customer</option>

        <option
          v-for="c in customers"
          :key="c.id"
          :value="c.id"
        >
          {{ c.name }}
        </option>

      </select>

      <input
        v-model="total"
        placeholder="Total"
        class="border rounded p-2"
      />

      <select
        v-model="status"
        class="border rounded p-2"
      >
        <option value="pending">Pending</option>
        <option value="processing">Processing</option>
        <option value="completed">Completed</option>
      </select>

    </div>

    <textarea
      v-model="notasInternas"
      placeholder="Internal notes"
      class="border rounded p-2 mt-4 w-full"
    ></textarea>

    <button
      @click="addOrder"
      class="bg-blue-600 text-white px-4 py-2 rounded mt-4 hover:bg-blue-700"
    >
      crear Order
    </button>

  </div>

  <!-- ORDERS LIST -->

  <div class="space-y-4">
    <h2 class="text-xl font-semibold mb-4">
      Modificar Ordenes
    </h2>

    <div
      v-for="o in orders"
      :key="o.id"
      class="bg-white shadow rounded-xl p-4"
    >

      <div class="flex justify-between items-center mb-2">

        <div class="font-semibold">
          Order #{{ o.id }}
        </div>

        <select
          :value="o.status"
          @change="changeStatus(o, $event.target.value)"
          class="border rounded p-1"
        >
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="completed">Completed</option>
        </select>

      </div>

      <div class="text-sm text-gray-600">
        Customer: {{ o.customer?.name }}
      </div>

      <div class="text-sm text-gray-600">
        Total: ${{ o.total }}
      </div>

      <textarea
        :value="o.notasInternas"
        @change="updateNotes(o, $event.target.value)"
        class="border rounded p-2 mt-3 w-full"
      ></textarea>

    </div>

  </div>

</div>

</template>