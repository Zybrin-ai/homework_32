const input = document.querySelector(`.search__input`);
const block = document.querySelector(`.input__text`);
async function getMove() {
  try {
    const move = await fetch(
      `https://www.omdbapi.com/?apikey=315838d1&s=${input.value}`
    );
    const dataMove = await move.json();
    block.innerHTML = "";
    if (dataMove.Response === "True") {
      dataMove.Search.forEach((element) => {
        const container = document.createElement("div");
        container.classList.add("input__text__container");
        const pPara = document.createElement("p");
        pPara.textContent = `${element.Title} ${element.Year}`;
        container.appendChild(pPara);
        const img = document.createElement("img");
        img.src = element.Poster;
        container.appendChild(img);
        block.appendChild(container);
      });
      block.style.opacity = "1";
    }
  } catch (error) {
    console.log("ошибка", error);
  }
}
input.addEventListener("input", () => {
  if (input.value.trim()) {
    getMove();
  } else {
    block.innerHTML = "";
  }
});
block.addEventListener("mouseleave", () => {
  block.style.opacity = "0";
});
block.addEventListener("mouseenter", () => {
  if (block.children.length > 0) {
    block.style.opacity = "1";
  }
});
