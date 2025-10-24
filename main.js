

const users = document.querySelector(".users");

fetch("https://68f8b266deff18f212b72478.mockapi.io/api/users")
  .then((res) => res.json())
  .then((data) => uiData(data))
  .catch((error) => console.log(error));

function uiData(data) {
  data.forEach((element) => {
    let user = document.createElement("div");
    user.classList.add("user");
    user.innerHTML = `
      <div>ID: ${element.id}</div>
      <div>name: ${element.name}</div>
      <div>surname: ${element.surname}</div>
      <div>phone_name: ${element.phone_number}</div>
      <div>adress: ${element.adress ?? element.address ?? ""}</div>
      <div>age: ${element.age}</div>
    `;
    users.appendChild(user);
  });
}

