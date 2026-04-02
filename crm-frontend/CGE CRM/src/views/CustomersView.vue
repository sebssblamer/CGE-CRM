<script setup>
import { ref, onMounted, computed } from "vue";
import {
  getCustomers,
  createCustomer,
  deleteCustomer,
  updateCustomer
} from "../api/api";

const customers = ref([]);

const name = ref("");
const email = ref("");
const phone = ref("");
const address = ref("");
const documentoFiscal = ref("");

const search = ref("");

async function loadCustomers() {
  customers.value = await getCustomers();
}

async function addCustomer() {

  await createCustomer({
    name: name.value,
    email: email.value,
    phone: phone.value,
    address: address.value,
    documentoFiscal: documentoFiscal.value
  });

  name.value = "";
  email.value = "";
  phone.value = "";
  address.value = "";
  documentoFiscal.value = "";

  await loadCustomers();
}

async function removeCustomer(id) {
  await deleteCustomer(id);
  await loadCustomers();
}

async function saveCustomer(customer) {

  await updateCustomer(customer.id, {
    name: customer.name,
    email: customer.email,
    phone: customer.phone,
    address: customer.address,
    documentoFiscal: customer.documentoFiscal
  });

  await loadCustomers();
}

const filteredCustomers = computed(() => {

  if (!search.value) {
    return customers.value;
  }

  return customers.value.filter(c =>
    c.name?.toLowerCase().includes(search.value.toLowerCase()) ||
    c.email?.toLowerCase().includes(search.value.toLowerCase()) ||
    c.phone?.toLowerCase().includes(search.value.toLowerCase())
  );

});

onMounted(loadCustomers);
</script>

<template>

<div class="max-w-5xl mx-auto p-6">

  <h1 class="text-3xl font-bold mb-6">
    Customers Module
  </h1>

  <!-- CREATE CUSTOMER -->

  <div class="bg-white shadow rounded-xl p-6 mb-8">

    <h2 class="text-xl font-semibold mb-4">
      Create Customer
    </h2>

    <div class="grid grid-cols-3 gap-4">

      <input
        v-model="name"
        placeholder="Name"
        class="border rounded p-2"
      />

      <input
        v-model="email"
        placeholder="Email"
        class="border rounded p-2"
      />

      <input
        v-model="phone"
        placeholder="Phone"
        class="border rounded p-2"
      />

    </div>

    <div class="grid grid-cols-2 gap-4 mt-4">

      <input
        v-model="address"
        placeholder="Address"
        class="border rounded p-2"
      />

      <input
        v-model="documentoFiscal"
        placeholder="RFC"
        class="border rounded p-2"
      />

    </div>

    <button
      @click="addCustomer"
      class="bg-blue-600 text-white px-4 py-2 rounded mt-4 hover:bg-blue-700"
    >
      Create Customer
    </button>

  </div>

  <!-- SEARCH -->

  <div class="mb-4">

    <input
      v-model="search"
      placeholder="Search customer..."
      class="border rounded p-2 w-full"
    />

  </div>

  <p class="text-sm text-gray-500 mb-4">
    {{ filteredCustomers.length }} customers found
  </p>

  <!-- CUSTOMERS LIST -->

  <div class="space-y-4">

    <div
      v-for="c in filteredCustomers"
      :key="c.id"
      class="bg-white shadow rounded-xl p-4"
    >

      <div class="flex justify-between items-center mb-2">

        <input
          v-model="c.name"
          class="font-semibold text-lg border rounded p-1"
        />

        <div class="space-x-2">

          <button
            @click="saveCustomer(c)"
            class="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
          >
            Save
          </button>

          <button
            @click="removeCustomer(c.id)"
            class="text-red-600 hover:text-red-800"
          >
            Delete
          </button>

        </div>

      </div>

      <input
        v-model="c.email"
        class="border rounded p-1 w-full mb-2"
      />

      <input
        v-model="c.phone"
        class="border rounded p-1 w-full mb-2"
      />

      <input
        v-model="c.address"
        class="border rounded p-1 w-full mb-2"
      />

      <input
        v-model="c.documentoFiscal"
        class="border rounded p-1 w-full"
      />

    </div>

  </div>

</div>

</template>