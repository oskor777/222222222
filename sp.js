fetch("https://jsonplaceholder.typicode.com/comments")
  .then((response) => response.json())
  .then((data) => renderData(data));

function renderData(data) {
  const container = document.createElement("div");
  container.classList.add("posts-container");

  const colors = [
    "rgba(255, 99, 132, 0.25)",
    "rgba(54, 162, 235, 0.25)",
    "rgba(255, 206, 86, 0.25)",
    "rgba(75, 192, 192, 0.25)",
    "rgba(153, 102, 255, 0.25)",
    "rgba(255, 159, 64, 0.25)",
  ];

  data.forEach((user, index) => {
    let div = document.createElement("div");
    div.classList.add("post");
    div.style.background = colors[index % colors.length];

    div.style.animationDelay = `${index * 0.05}s`; // birin-ketin animatsiya

    div.innerHTML = `
      <h2>${user.id}</h2>
      <p>${user.name}</p>
      <h4>${user.email}</h4>
      <p>${user.body}</p>
    `;

    container.appendChild(div);
  });

  document.body.appendChild(container);
}
