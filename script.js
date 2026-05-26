const storyPhotos = [
  {
    src: "251687707185_.pic_hd.jpg",
    caption: "院落光影",
    kicker: "Courtyard",
    title: "从一扇门，走进另一种节奏。",
    text: "旅途里最舒服的片刻，常常不是赶到某个地点，而是在院落、屋檐和树影之间慢下来。"
  },
  {
    src: "321687707331_.pic_hd.jpg",
    caption: "屋檐与绿意",
    kicker: "Texture",
    title: "古老的线条，藏在新鲜的绿色里。",
    text: "屋檐、墙面、树叶和阳光叠在一起，像把城市的旧时光轻轻展开。"
  },
  {
    src: "361687707403_.pic_hd.jpg",
    caption: "溪谷漫步",
    kicker: "Trail",
    title: "水声把路带向更深处。",
    text: "山路不急着给出答案，只把清凉、潮湿的空气和一路向前的心情留下。"
  },
  {
    src: "451687707533_.pic_hd.jpg",
    caption: "夜色洪崖洞",
    kicker: "City lights",
    title: "夜晚让山城有了另一张脸。",
    text: "灯火沿着楼宇层层亮起，白天的安静被热闹接住，旅行也忽然变得更有电影感。"
  }
];

const photos = [
  ["15031687512732_.pic.jpg", "出发前的合影"],
  ["15051687512733_.pic.jpg", "校园里的夏天"],
  ["15071687512733_.pic.jpg", "旅行开始"],
  ["241687707166_.pic_hd.jpg", "寺院前的同行者"],
  ["261687707207_.pic_hd.jpg", "山城街巷"],
  ["271687707213_.pic_hd.jpg", "路上的停留"],
  ["281687707224_.pic_hd.jpg", "古建筑细节"],
  ["291687707235_.pic_hd.jpg", "园林水色"],
  ["301687707277_.pic_hd.jpg", "树下小径"],
  ["311687707304_.pic_hd.jpg", "清凉一刻"],
  ["331687707350_.pic_hd.jpg", "山间一隅"],
  ["341687707376_.pic_hd.jpg", "沿路风景"],
  ["351687707389_.pic_hd.jpg", "森林木亭"],
  ["371687707412_.pic_hd.jpg", "山路"],
  ["381687707422_.pic_hd.jpg", "回望"],
  ["391687707461_.pic_hd.jpg", "绿荫深处"],
  ["401687707468_.pic_hd.jpg", "小船入林"],
  ["411687707491_.pic_hd.jpg", "静水"],
  ["421687707503_.pic_hd.jpg", "旅途剪影"],
  ["431687707517_.pic_hd.jpg", "午后"],
  ["441687707527_.pic_hd.jpg", "山间光线"],
  ["461687707619_.pic.jpg", "城市夜游"],
  ["471687707635_.pic.jpg", "灯火层叠"],
  ["481687707658_.pic.jpg", "夜晚街景"],
  ["491687707675_.pic.jpg", "山城灯海"]
];

const allPhotos = [
  ...storyPhotos.map((photo) => [photo.src, photo.caption]),
  ...photos
];
const storyList = document.querySelector("#storyList");
const grid = document.querySelector("#galleryGrid");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightboxImage");
const lightboxCaption = document.querySelector("#lightboxCaption");
const closeButton = document.querySelector("#closeLightbox");
const prevButton = document.querySelector("#prevPhoto");
const nextButton = document.querySelector("#nextPhoto");
let currentIndex = 0;

storyPhotos.forEach((photo) => {
  const index = allPhotos.findIndex(([src]) => src === photo.src);
  const article = document.createElement("article");
  article.className = "story-panel";
  article.innerHTML = `
    <button class="story-photo" type="button" aria-label="查看照片：${photo.caption}">
      <img src="${photo.src}" alt="${photo.caption}" loading="lazy">
    </button>
    <div class="story-copy">
      <p class="eyebrow">${photo.kicker}</p>
      <h3>${photo.title}</h3>
      <p>${photo.text}</p>
    </div>
  `;
  article.querySelector("button").addEventListener("click", () => openLightbox(index));
  storyList.appendChild(article);
});

photos.forEach(([src, caption], index) => {
  const button = document.createElement("button");
  button.className = "photo-card";
  button.type = "button";
  button.setAttribute("aria-label", `查看照片：${caption}`);
  button.innerHTML = `<img src="${src}" alt="${caption}" loading="lazy"><span>${caption}</span>`;
  button.addEventListener("click", () => openLightbox(storyPhotos.length + index));
  grid.appendChild(button);
});

function openLightbox(index) {
  currentIndex = index;
  renderLightbox();
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  closeButton.focus();
}

function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
}

function renderLightbox() {
  const [src, caption] = allPhotos[currentIndex];
  lightboxImage.src = src;
  lightboxImage.alt = caption;
  lightboxCaption.textContent = `${caption} · ${currentIndex + 1} / ${allPhotos.length}`;
}

function movePhoto(step) {
  currentIndex = (currentIndex + step + allPhotos.length) % allPhotos.length;
  renderLightbox();
}

closeButton.addEventListener("click", closeLightbox);
prevButton.addEventListener("click", () => movePhoto(-1));
nextButton.addEventListener("click", () => movePhoto(1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("is-open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") movePhoto(-1);
  if (event.key === "ArrowRight") movePhoto(1);
});
