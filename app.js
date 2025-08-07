const output = document.getElementById('output');

function show(data) {
  output.textContent = JSON.stringify(data, null, 2);
}

// GET
async function getUsers() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  const data = await res.json();
  show(data);
}

// POST
async function createUser() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Тестовый пользователь', email: 'test@example.com' })
  });
  const data = await res.json();
  show(data);
}

// PUT
async function updateUser() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users/1', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Обновлённый пользователь', email: 'updated@example.com' })
  });
  const data = await res.json();
  show(data);
}

// DELETE
async function deleteUser() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users/1', {
    method: 'DELETE'
  });
  show({ status: res.status, message: 'Пользователь удалён' });
}

// Ошибка 404
async function causeError() {
  const res = await fetch('https://jsonplaceholder.typicode.com/invalid-endpoint');
  show({ status: res.status, statusText: res.statusText });
}
