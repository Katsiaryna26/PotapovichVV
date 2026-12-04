const sections = [
  {
    title: "Школьные годы", folder: "Школьные годы",
    files: ["Школьные годы/IMG_20240213_124355.jpg", "Школьные годы/IMG_20240213_124415.jpg", "Школьные годы/IMG_20240213_124430.jpg", "Школьные годы/01.jpg", "Школьные годы/школа.pdf"],
    area: [15.5, 37, 34.5, 46.5]
  },
  {
    title: "Рабочий период", folder: "Рабочий период",
    files: ["Рабочий период/музыканты.jpg", "Рабочий период/потапович - фандок2.jpg", "Рабочий период/99 - подписать - фото помещено для наглядности.jpg", "Рабочий период/фандок.pdf"],
    area: [4.8, 55, 23.8, 65]
  },
  {
    title: "Война в Афганистане", folder: "Война в Афганистане",
    files: ["Война в Афганистане/потапович в армии.jpg", "Война в Афганистане/01.jpg", "Война в Афганистане/02.jpg", "Война в Афганистане/03.jpg", "Война в Афганистане/04.jpg", "Война в Афганистане/05.jpg", "Война в Афганистане/06.jpg", "Война в Афганистане/07.jpg", "Война в Афганистане/Афган.pdf"],
    area: [21.8, 68, 41.7, 77]
  },
  {
    title: "Книга память", folder: "Книга память",
    files: ["Книга память/скрин.jpg", "Книга память/фото.jpg", "Книга память/память- книга р.pdf"],
    area: [8, 77, 28.2, 87.5]
  },
  {
    title: "Газеты о нём", folder: "Газеты о нем",
    files: ["Газеты о нем/IMG_20240126_162632.jpg", "Газеты о нем/IMG_20240213_124150.jpg", "Газеты о нем/IMG_20240213_124201.jpg", "Газеты о нем/IMG_20240213_124623.png", "Газеты о нем/IMG_20240213_124226.png", "Газеты о нем/Потапович 02.jpg"],
    area: [77.2, 37, 96.8, 46.5]
  },
  {
    title: "В памяти навсегда", folder: "В памяти навсегда",
    files: ["В памяти навсегда/послесмертие.pdf", "В памяти навсегда/Афган35-02.jpg", "В памяти навсегда/IMG_20240126_161054.png", "В памяти навсегда/IMG_20240213_121136.jpg", "В памяти навсегда/IMG_20240213_124445.jpg", "В памяти навсегда/IMG_20240213_124505.jpg", "В памяти навсегда/IMG_20240213_124516.jpg", "В памяти навсегда/IMG_20240213_124530.jpg", "В памяти навсегда/IMG_20261125_164033.jpg", "В памяти навсегда/Афган35-01.jpg", "В памяти навсегда/слет Афганцев.jpg", "В памяти навсегда/СШ28 уборка Потапович.jpg", "В памяти навсегда/СШ28 уборка Потапович2.jpg", "В памяти навсегда/ЦДиТ.jpg", "В памяти навсегда/VID_20260507_111356.mp4"],
    area: [76.3, 56, 97, 66]
  },
  {
    title: "Использованные материалы", folder: "Использованные материалы",
    files: ["Использованные материалы/Литература.pdf"],
    area: [71.8, 77, 97, 88]
  }
];

const hotspotRoot = document.querySelector("#hotspots");
const dialog = document.querySelector("#section-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogContent = document.querySelector("#dialog-content");
let activeCarousel = null;

function fileName(path) { return path.split("/").at(-1); }
function isImage(path) { return /\.(jpe?g|png|webp|gif)$/i.test(path); }
function isVideo(path) { return /\.(mp4|webm|ogg)$/i.test(path); }
function isPdf(path) { return /\.pdf$/i.test(path); }

sections.forEach((section) => {
  const [left, top, right, bottom] = section.area;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "hotspot";
  button.setAttribute("aria-label", `Открыть раздел «${section.title}»`);
  button.title = section.title;
  button.style.left = `${left}%`;
  button.style.top = `${top}%`;
  button.style.width = `${right - left}%`;
  button.style.height = `${bottom - top}%`;
  button.addEventListener("click", () => openSection(section));
  hotspotRoot.append(button);
});

function openSection(section) {
  activeCarousel = null;
  dialogTitle.textContent = section.title;
  dialogContent.replaceChildren();

  const images = section.files.filter(isImage);
  const videos = section.files.filter(isVideo);
  const pdfs = section.files.filter(isPdf);
  const documents = section.files.filter((path) => !isImage(path) && !isVideo(path) && !isPdf(path));

  pdfs.forEach((path) => {
    const text = window.posterTexts?.[path];
    if (!text) return;
    const article = document.createElement("div");
    article.className = "section-text";
    article.innerHTML = text;
    dialogContent.append(article);
  });

  if (images.length) addCarousel(images, (path) => {
    if (section.title !== "В памяти навсегда") {
      return path.includes("99 - ") ? "Фотография носит иллюстративный характер" : "";
    }
    const captions = {
      "В памяти навсегда/Афган35-02.jpg": "15.02.2024 — траурный салют почётного караула.",
      "В памяти навсегда/IMG_20240126_161054.png": "Стенд в музее ГУО «Гимназия № 2 г. Бобруйска».",
      "В памяти навсегда/IMG_20240213_121136.jpg": "15.02.2024 — торжественное мероприятие с учащимися школы в народном музее боевой и трудовой славы ОАО «ФанДОК» УК «Центр досуга и творчества г. Бобруйска».",
      "В памяти навсегда/IMG_20240213_124445.jpg": "25.12.1989 — возложение венков на могиле В. В. Потаповича.",
      "В памяти навсегда/IMG_20240213_124505.jpg": "09.05.1990 — возложение венков на могиле В. В. Потаповича.",
      "В памяти навсегда/IMG_20240213_124516.jpg": "1991 г. — посещение захоронения ветеранами войны в Афганистане и сотрудниками ПО «Бобруйскдрев».",
      "В памяти навсегда/IMG_20240213_124530.jpg": "1991 г. — посещение захоронения ветеранами войны в Афганистане и сотрудниками ПО «Бобруйскдрев».",
      "В памяти навсегда/IMG_20261125_164033.jpg": "Экспозиция уголка боевой славы в нашей школе, посвящённая В. В. Потаповичу.",
      "В памяти навсегда/Афган35-01.jpg": "25.12.2024 — торжественное мероприятие в честь 45-летия ввода войск в Афганистан у памятника воинам-интернационалистам.",
      "В памяти навсегда/СШ28 уборка Потапович.jpg": "2024 год — учащиеся ГУО «Средняя школа № 28 г. Бобруйска» ухаживают за захоронением.",
      "В памяти навсегда/СШ28 уборка Потапович2.jpg": "2024 год — учащиеся ГУО «Средняя школа № 28 г. Бобруйска» ухаживают за захоронением.",
      "В памяти навсегда/ЦДиТ.jpg": "Встреча ветеранов в народном музее боевой и трудовой славы ОАО «ФанДОК» УК «Центр досуга и творчества г. Бобруйска»."
    };
    return captions[path] || "";
  });

  videos.forEach((path) => {
    const video = document.createElement("video");
    video.className = "section-video";
    video.controls = true;
    video.preload = "metadata";
    video.src = path;
    video.setAttribute("aria-label", section.title);
    if (section.title === "В памяти навсегда") {
      const caption = document.createElement("p");
      caption.className = "video-caption";
      caption.textContent = "Фрагмент торжественной линейки 08.05.2026 г. учащихся школы у захоронения В. В. Потаповича.";
      dialogContent.append(video, caption);
    } else {
      dialogContent.append(video);
    }
  });

  if (documents.length) {
    const list = document.createElement("div");
    list.className = "file-list";
    documents.forEach((path) => {
      const row = document.createElement("div");
      row.className = "file-item";
      const label = document.createElement("span");
      label.className = "file-name";
      label.textContent = fileName(path);
      row.append(label);
      list.append(row);
    });
    dialogContent.append(list);
  }

  if (!section.files.length) {
    const note = document.createElement("p");
    note.className = "empty-note";
    note.textContent = `В папке «${section.folder}» нет файлов.`;
    dialogContent.append(note);
  }
  dialog.showModal();
}

function addCarousel(images, captionForImage = () => "") {
  const figure = document.createElement("figure");
  figure.className = "carousel";
  const frame = document.createElement("div");
  frame.className = "carousel-frame";
  const image = document.createElement("img");
  image.alt = "";
  image.decoding = "async";
  frame.append(image);
  const previous = document.createElement("button");
  previous.className = "slide-arrow slide-previous";
  previous.type = "button";
  previous.setAttribute("aria-label", "Предыдущее фото");
  previous.textContent = "‹";
  const next = document.createElement("button");
  next.className = "slide-arrow slide-next";
  next.type = "button";
  next.setAttribute("aria-label", "Следующее фото");
  next.textContent = "›";
  frame.append(previous, next);
  const caption = document.createElement("figcaption");
  caption.hidden = true;
  const controls = document.createElement("div");
  controls.className = "carousel-controls";
  const count = document.createElement("span");
  count.className = "slide-count";
  count.setAttribute("aria-live", "polite");
  const dots = document.createElement("div");
  dots.className = "carousel-dots";
  const dotButtons = images.map((_, dotIndex) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", `Фото ${dotIndex + 1}`);
    dot.addEventListener("click", () => show(dotIndex));
    dots.append(dot);
    return dot;
  });
  controls.append(count, dots);
  figure.append(frame, caption, controls);
  dialogContent.append(figure);

  let index = 0;
  let changeToken = 0;
  const show = (newIndex) => {
    index = (newIndex + images.length) % images.length;
    const source = images[index];
    const token = ++changeToken;
    const updateImage = () => {
      if (token !== changeToken) return;
      image.classList.add("is-changing");
      image.onload = () => {
        if (token === changeToken) requestAnimationFrame(() => image.classList.remove("is-changing"));
      };
      image.onerror = () => {
        if (token === changeToken) image.classList.remove("is-changing");
      };
      image.src = source;
    };
    if (!image.getAttribute("src")) {
      updateImage();
    } else if (image.getAttribute("src") !== source) {
      const preload = new Image();
      preload.onload = updateImage;
      preload.onerror = updateImage;
      preload.src = source;
    }
    caption.textContent = captionForImage(images[index]);
    caption.hidden = !caption.textContent;
    count.textContent = `${index + 1} / ${images.length}`;
    previous.disabled = images.length < 2;
    next.disabled = images.length < 2;
    dotButtons.forEach((dot, dotIndex) => {
      dot.classList.toggle("is-active", dotIndex === index);
      dot.setAttribute("aria-pressed", String(dotIndex === index));
    });
  };
  previous.addEventListener("click", () => show(index - 1));
  next.addEventListener("click", () => show(index + 1));
  let touchStartX = null;
  frame.addEventListener("touchstart", (event) => {
    if (event.touches.length === 1) touchStartX = event.touches[0].clientX;
  }, { passive: true });
  frame.addEventListener("touchend", (event) => {
    if (touchStartX === null || !event.changedTouches.length) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(deltaX) < 45 || images.length < 2) return;
    show(index + (deltaX < 0 ? 1 : -1));
  }, { passive: true });
  activeCarousel = { show, images };
  show(0);
}

let closeTimer = null;
function closeDialogSmoothly() {
  if (!dialog.open || dialog.classList.contains("is-closing")) return;
  dialog.classList.add("is-closing");
  closeTimer = window.setTimeout(() => {
    dialog.close();
    dialog.classList.remove("is-closing");
    activeCarousel = null;
    closeTimer = null;
  }, 220);
}

document.querySelector(".close-button").addEventListener("click", closeDialogSmoothly);
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeDialogSmoothly();
});
dialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeDialogSmoothly();
});
dialog.addEventListener("keydown", (event) => {
  if (!activeCarousel || activeCarousel.images.length < 2) return;
  if (event.key === "ArrowRight") activeCarousel.show(activeCarousel.images.indexOf(dialogContent.querySelector(".carousel img").getAttribute("src")) + 1);
  if (event.key === "ArrowLeft") activeCarousel.show(activeCarousel.images.indexOf(dialogContent.querySelector(".carousel img").getAttribute("src")) - 1);
});
