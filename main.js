const images = [
  { name: "Augusta", img: "Augusta.png" },
  { name: "Betto", img: "Betto.png" },
  { name: "Caio", img: "Caio.png" },
  { name: "Cida", img: "Cida.png" },
  { name: "Donizete", img: "Donizete.png" },
  { name: "Gi", img: "Gi.png" },
  { name: "Julieta", img: "Julieta.png" },
  { name: "Lari", img: "Lari.png" },
  { name: "Laurinha", img: "Laurinha.png" },
  { name: "Miguelzinho", img: "Miguelzinho.png" },
  { name: "Ryan", img: "ryan.png" },
  { name: "Thais", img: "Thais.png" },
  { name: "Tia Beth", img: "Tia Beth.png" },
  { name: "Vithoria", img: "Vithoria.png" },
  { name: "Vitor", img: "Vitor.png" },
  { name: "Wellness", img: "Wellnes.png" },
];

const deck = document.querySelector("#deck");
const wrapperCardGenerated = document.querySelector("#card-generated");
const askList = document.querySelector("#ask-generated-list");

const drawBtn = document.getElementById("draw-btn");

const disableCard = (element) => {
  element.classList.add("disabled");
};

images.forEach((image) => {
  const li = document.createElement("li");
  const img = document.createElement("img");
  const p = document.createElement("p");

  img.src = `assets/${image.img}`;
  p.textContent = image.name;

  li.addEventListener("click", () => disableCard(li));

  li.appendChild(img);
  li.appendChild(p);

  document.querySelector("#deck").appendChild(li);
});

const drawCard = async () => {
  let ask = [];

  await fetch("./ask.json")
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      ask = data;
    })
    .catch(() => (ask = []));

  const randomCard = images[Math.floor(Math.random() * images.length)];
  const randomAsk = ask[Math.floor(Math.random() * ask.length)];

  console.log(randomCard, randomAsk);

  const img = document.createElement("img");

  img.src = `assets/${randomCard.img}`;
  img.classList.add("card-generated");

  const askItem = askList.appendChild(document.createElement("li"));
  const askTitle = askItem.appendChild(document.createElement("p"));
  const askDescription = askItem.appendChild(document.createElement("p"));

  askTitle.textContent = randomAsk.name;
  askDescription.textContent = randomAsk.description;

  wrapperCardGenerated.appendChild(img);

  drawBtn.disabled = true;
};

// Events
drawBtn.addEventListener("click", drawCard);
