// Cargar el archivo JSON con fetch
fetch("menu.json")
  .then(response => response.json())
  .then(data => crearMenu(data))
  .catch(error => console.error("Error al cargar el menú:", error));

  function crearMenu(menuData) {
  const menuContainer = document.getElementById("menu");

  menuData.forEach(item => {
    const li = document.createElement("li");
    const enlace = document.createElement("a");
    enlace.textContent = item.titulo;
    enlace.href = item.enlace;

    li.appendChild(enlace);

    // Verificar si tiene submenús
    if (item.submenus && item.submenus.length > 0) {
      li.classList.add("dropdown");
      const submenu = crearSubmenu(item.submenus);
      li.appendChild(submenu);
    }

    menuContainer.appendChild(li);
  });
}

// Función para crear submenús
function crearSubmenu(submenus) {
  const ul = document.createElement("ul");
  ul.classList.add("submenu");

  submenus.forEach(subitem => {
    const li = document.createElement("li");
    const enlace = document.createElement("a");
    enlace.textContent = subitem.titulo;
    enlace.href = subitem.enlace;
    li.appendChild(enlace);

    // Subnivel adicional
    if (subitem.submenus && subitem.submenus.length > 0) {
      li.classList.add("dropdown-sub");
      const subsubmenu = crearSubmenu(subitem.submenus);
      subsubmenu.classList.remove("submenu");
      subsubmenu.classList.add("submenu-sub");
      li.appendChild(subsubmenu);
    }

    ul.appendChild(li);
  });

  return ul;
}