const container = document.getElementById("users_container");
const inputName = document.getElementById("name");
const inputAge = document.getElementById("age");
const createButton = document.getElementById("button");

const getUsers = async () => {
  try {
    const response = await fetch("/api");

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log("Usuarios recibidos:", data);

    showUsers(data);
  } catch (error) {
    console.error("Hubo un error al obtener los usuarios: " + error);
    container.innerHTML = `<p class="error">Error al cargar usuarios: ${error.message}</p>`;
  }
};

const createUsers = async (e) => {
  const age = Number(inputAge.value);

  if (isNaN(age)) {
    console.error("La edad debe ser un número válido");
    return;
  }

  const body = {
    name: inputName.value,
    age: age,
  };

  try {
    const response = await fetch("/api", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    getUsers();
  } catch (error) {
    console.error("Hubo un error al crear los usuarios: " + error);
  }
};

const deleteUsers = async (id) => {
  try {
    const response = await fetch(`/api/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    console.log("Lista actualizada: ", data);

    showUsers(data);
  } catch (error) {
    console.error("Error al eliminar usuario:", error);
  }
};

const showUsers = (users) => {
  container.innerHTML = "";

  if (!users || users.length === 0) {
    container.innerHTML = "<p>No hay usuarios disponibles</p>";
    return;
  }

  users.forEach((user) => {
    const userCard = document.createElement("article");
    userCard.className = "user_card";

    userCard.innerHTML = `
        <h3 class="user_name">${user.name}</h3>
        
        <div class="description_container">
          <p>Edad: ${user.age}</p>
          <p>ID: ${user.id}</p>
        </div>
        
        <button onclick="deleteUsers(${user.id})" class="delete_button">Eliminar</button>
    `;

    container.appendChild(userCard);
  });
};

getUsers();
createButton.addEventListener("click", createUsers);
