import { apiFetch } from "./client";

const API_URL = "http://localhost:3000";

export async function login(email, password) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  return res.json();
}

export async function getCustomers() {
  return apiFetch(`${API_URL}/customers`);
}

export async function createCustomer(customer) {
  return apiFetch(`${API_URL}/customers`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(customer),
  });
}

export async function updateCustomer(id, data) {
  return apiFetch(`${API_URL}/customers/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });
}

export async function deleteCustomer(id) {
  return apiFetch(`${API_URL}/customers/${id}`, {
    method: "DELETE",
  });
}

export async function refreshToken(userId, refreshToken) {
  const res = await fetch(`${API_URL}/auth/refresh`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      userId,
      refreshToken,
    }),
  });

  return res.json();
}

export async function getOrdersByCustomer(customerId) {
  return apiFetch(`${API_URL}/orders/customer/${customerId}`);
}

export async function createOrder(order) {
  return apiFetch(`${API_URL}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(order)
  });
}

export async function getOrders() {
  return apiFetch(`${API_URL}/orders`);
}

export async function updateOrder(id, data) {
  return apiFetch(`${API_URL}/orders/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
}