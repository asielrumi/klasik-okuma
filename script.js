
const books = [
  {
    title: "Suç ve Ceza",
    author: "Fyodor Dostoyevski",
    category: "Dünya Klasikleri",
    cover: "https://covers.openlibrary.org/b/isbn/9786052237403-L.jpg"
  },
  {
    title: "Çalıkuşu",
    author: "Reşat Nuri Güntekin",
    category: "Türk Klasikleri",
    cover: "https://covers.openlibrary.org/b/isbn/9789751000014-L.jpg"
  },
  {
    title: "Kürk Mantolu Madonna",
    author: "Sabahattin Ali",
    category: "Türk Klasikleri",
    cover: "https://covers.openlibrary.org/b/isbn/9789753638029-L.jpg"
  },
  {
    title: "Sefiller",
    author: "Victor Hugo",
    category: "Dünya Klasikleri",
    cover: "https://covers.openlibrary.org/b/isbn/9789754589024-L.jpg"
  },
  {
    title: "Mai ve Siyah",
    author: "Halit Ziya Uşaklıgil",
    category: "Türk Klasikleri",
    cover: "https://covers.openlibrary.org/b/isbn/9789754700017-L.jpg"
  },
  {
    title: "Savaş ve Barış",
    author: "Lev Tolstoy",
    category: "Dünya Klasikleri",
    cover: "https://covers.openlibrary.org/b/isbn/9786053321232-L.jpg"
  },
  {
    title: "İnce Memed",
    author: "Yaşar Kemal",
    category: "Türk Klasikleri",
    cover: "https://covers.openlibrary.org/b/isbn/9789750807148-L.jpg"
  },
  {
    title: "Dönüşüm",
    author: "Franz Kafka",
    category: "Dünya Klasikleri",
    cover: "https://covers.openlibrary.org/b/isbn/9786053601236-L.jpg"
  },
  {
    title: "Aşk-ı Memnu",
    author: "Halit Ziya Uşaklıgil",
    category: "Türk Klasikleri",
    cover: "https://covers.openlibrary.org/b/isbn/9789754700024-L.jpg"
  },
  {
    title: "Küçük Prens",
    author: "Antoine de Saint-Exupéry",
    category: "Çocuk ve Gençlik",
    cover: "https://covers.openlibrary.org/b/isbn/9789750722984-L.jpg"
  }
];

const dictionary = {
  "müphem": {
    meaning: "Açık ve belirgin olmayan, anlaşılması güç.",
    synonym: "Belirsiz, kapalı.",
    example: "Aklında müphem düşünceler vardı."
  },
  "tefekkür": {
    meaning: "Bir konu üzerinde derinlemesine düşünme.",
    synonym: "Düşünme, fikir yürütme.",
    example: "Uzun bir tefekkürün ardından kararını verdi."
  },
  "mütereddit": {
    meaning: "Karar vermekte zorlanan, tereddüt eden.",
    synonym: "Kararsız, tereddütlü.",
    example: "Mütereddit bir tavırla kapıya yaklaştı."
  },
  "sükûnet": {
    meaning: "Sessizlik ve huzur hâli.",
    synonym: "Dinginlik, sakinlik.",
    example: "Odanın içinde derin bir sükûnet vardı."
  },
  "ihtimam": {
    meaning: "Bir işe özen ve dikkat gösterme.",
    synonym: "Özen, dikkat.",
    example: "Kitaplarını büyük bir ihtimamla saklardı."
  },
  "mukadderat": {
    meaning: "Olacağı düşünülen, yazgı olarak kabul edilen şeyler.",
    synonym: "Kader, yazgı.",
    example: "Mukadderat hakkında düşünüyordu."
  },
  "mütevazı": {
    meaning: "Gösterişten uzak, alçak gönüllü.",
    synonym: "Alçak gönüllü, sade.",
    example: "Oldukça mütevazı bir insandı."
  }
};

const sampleText = `
  İnsan bazen kendi düşüncelerinin içinde kaybolur. Geçmişin izleri,
  geleceğe dair umutlar ve henüz cevabı bulunmamış sorular zihninde
  dolaşır. Bir akşam penceresinin önünde oturan genç, hayatın
  müphem yollarını anlamaya çalışıyordu. Uzun bir tefekkürün ardından
  içindeki kararsızlığın farkına vardı. Biraz sükûnet bulmak,
  düşüncelerini toparlamak istiyordu. Hayata ihtimam göstermek,
  küçük güzellikleri fark etmek ve mukadderat karşısında mütevazı
  kalmak gerektiğini düşündü.
`;

const STORAGE = {
  words: "klasikOkumaWords",
  lists: "klasikOkumaLists",
  endings: "klasikOkumaEndings",
  profile: "klasikOkumaProfile"
};

function loadData(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    console.error("Kayıt okunamadı:", error);
    return fallback;
  }
}

function saveData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    alert("Tarayıcı verileri kaydedemedi. Depolama alanını kontrol et.");
    return false;
  }
}

let savedWords = loadData(STORAGE.words, []);
let lists = loadData(STORAGE.lists, {
  later: [],
  reading: [],
  read: []
});
let endings = loadData(STORAGE.endings, []);
let profile = loadData(STORAGE.profile, {
  name: "",
  bio: "",
  public: false,
  image: ""
});

let currentBook = null;
let currentWord = null;
let currentList = "later";
let fontSize = 19;

const bookGrid = document.getElementById("bookGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const readingText = document.getElementById("readingText");

function safeText(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function showBooks(list) {
  bookGrid.innerHTML = "";

  document.getElementById("emptyBooks").hidden = list.length !== 0;

  list.forEach(book => {
    const card = document.createElement("article");
    card.className = "book-card";

    const img = document.createElement("img");
    img.src = book.cover;
    img.alt = book.title + " kitap kapağı";
    img.loading = "lazy";
    img.onerror = () => {
      img.src = "https://placehold.co/300x420/f0e4d3/5b1825?text=Kitap";
    };

    const info = document.createElement("div");
    info.className = "book-info";

    const title = document.createElement("h3");
    title.textContent = book.title;

    const author = document.createElement("p");
    author.textContent = book.author;

    const category = document.createElement("p");
    category.className = "book-category";
    category.textContent = book.category;

    const actions = document.createElement("div");
    actions.className = "book-actions";

    const openButton = document.createElement("button");
    openButton.className = "primary-btn";
    openButton.textContent = "Okuma ekranını aç";
    openButton.addEventListener("click", () => openBook(book));

    const laterButton = document.createElement("button");
    laterButton.className = "secondary-btn";
    laterButton.textContent = "Sonra okuyacağım";
    laterButton.addEventListener("click", () => moveBook(book.title, "later"));

    actions.append(openButton, laterButton);
    info.append(title, author, category, actions);
    card.append(img, info);
    bookGrid.appendChild(card);
  });
}

function filterBooks() {
  const query = searchInput.value.trim().toLocaleLowerCase("tr-TR");
  const category = categoryFilter.value;

  const filtered = books.filter(book => {
    const matchesText =
      book.title.toLocaleLowerCase("tr-TR").includes(query) ||
      book.author.toLocaleLowerCase("tr-TR").includes(query);

    const matchesCategory =
      category === "Tümü" || book.category === category;

    return matchesText && matchesCategory;
  });

  showBooks(filtered);
}

searchInput.addEventListener("input", filterBooks);
categoryFilter.addEventListener("change", filterBooks);

function openBook(book) {
  currentBook = book;

  document.getElementById("readerTitle").textContent = book.title;
  document.getElementById("readerAuthor").textContent = book.author;

  readingText.innerHTML = sampleText.trim().split(/\s+/).map(word => {
    const clean = word.toLocaleLowerCase("tr-TR").replace(/[.,!?;:]/g, "");

    if (dictionary[clean]) {
      return `<span class="word-highlight" data-word="${safeText(clean)}">${word}</span>`;
    }

    return safeText(word);
  }).join(" ");

  readingText.style.fontSize = fontSize + "px";
  document.getElementById("okuma").hidden = false;
  document.getElementById("okuma").scrollIntoView({ behavior: "smooth" });
}

readingText.addEventListener("click", event => {
  const target = event.target.closest(".word-highlight");
  if (!target) return;

  const word = target.dataset.word;
  const details = dictionary[word];
  if (!details) return;

  currentWord = word;
  document.getElementById("popupWord").textContent = word;
  document.getElementById("popupMeaning").textContent = details.meaning;
  document.getElementById("popupSynonym").textContent = details.synonym;
  document.getElementById("popupExample").textContent = details.example;

  const alreadySaved = savedWords.some(item => item.word === word);
  document.getElementById("saveWord").textContent =
    alreadySaved ? "Kelime defterimden çıkar" : "Kelime defterime ekle";

  document.getElementById("wordMessage").textContent = "";
  document.getElementById("wordPopup").hidden = false;
});

document.getElementById("closePopup").addEventListener("click", () => {
  document.getElementById("wordPopup").hidden = true;
});

document.getElementById("saveWord").addEventListener("click", () => {
  if (!currentWord) return;

  const existingIndex = savedWords.findIndex(item => item.word === currentWord);

  if (existingIndex >= 0) {
    savedWords.splice(existingIndex, 1);
    document.getElementById("wordMessage").textContent = "Kelime defterinden çıkarıldı.";
  } else {
    savedWords.push({
      word: currentWord,
      ...dictionary[currentWord]
    });
    document.getElementById("wordMessage").textContent = "Kelime defterine eklendi.";
  }

  saveData(STORAGE.words, savedWords);
  renderWords();
  updateStats();

  document.getElementById("saveWord").textContent =
    existingIndex >= 0 ? "Kelime defterime ekle" : "Kelime defterimden çıkar";
});

function renderWords() {
  const container = document.getElementById("wordList");
  container.innerHTML = "";

  document.getElementById("emptyWords").hidden = savedWords.length > 0;

  savedWords.forEach(item => {
    const card = document.createElement("article");
    card.className = "word-card";

    const heading = document.createElement("h3");
    heading.textContent = item.word;

    const meaning = document.createElement("p");
    meaning.textContent = "Anlamı: " + item.meaning;

    const synonym = document.createElement("p");
    synonym.textContent = "Eş anlamlısı: " + item.synonym;

    const example = document.createElement("p");
    example.textContent = "Örnek: " + item.example;

    const remove = document.createElement("button");
    remove.className = "secondary-btn";
    remove.textContent = "Defterden sil";
    remove.addEventListener("click", () => {
      savedWords = savedWords.filter(word => word.word !== item.word);
      saveData(STORAGE.words, savedWords);
      renderWords();
      updateStats();
    });

    card.append(heading, meaning, synonym, example, remove);
    container.appendChild(card);
  });
}

document.getElementById("fontUp").addEventListener("click", () => {
  fontSize = Math.min(fontSize + 2, 32);
  readingText.style.fontSize = fontSize + "px";
});

document.getElementById("fontDown").addEventListener("click", () => {
  fontSize = Math.max(fontSize - 2, 14);
  readingText.style.fontSize = fontSize + "px";
});

document.getElementById("markReading").addEventListener("click", () => {
  if (currentBook) moveBook(currentBook.title, "reading");
});

document.getElementById("markRead").addEventListener("click", () => {
  if (currentBook) moveBook(currentBook.title, "read");
});

document.getElementById("backToLibrary").addEventListener("click", () => {
  document.getElementById("okuma").hidden = true;
  document.getElementById("kutuphane").scrollIntoView({ behavior: "smooth" });
});

function moveBook(title, destination) {
  Object.keys(lists).forEach(key => {
    lists[key] = lists[key].filter(item => item !== title);
  });

  if (!lists[destination].includes(title)) {
    lists[destination].push(title);
  }

  saveData(STORAGE.lists, lists);
  renderPersonalList();
  updateStats();
}

document.querySelectorAll(".list-tab").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".list-tab").forEach(tab => {
      tab.classList.remove("active");
    });

    button.classList.add("active");
    currentList = button.dataset.list;
    renderPersonalList();
  });
});

function renderPersonalList() {
  const container = document.getElementById("personalBookList");
  container.innerHTML = "";

  const selectedBooks = books.filter(book =>
    lists[currentList].includes(book.title)
  );

  document.getElementById("emptyPersonalList").hidden =
    selectedBooks.length > 0;

  selectedBooks.forEach(book => {
    const card = document.createElement("article");
    card.className = "book-card";

    const title = document.createElement("h3");
    title.textContent = book.title;

    const author = document.createElement("p");
    author.textContent = book.author;

    const info = document.createElement("div");
    info.className = "book-info";
    info.append(title, author);

    const open = document.createElement("button");
    open.className = "primary-btn";
    open.textContent = "Kitabı aç";
    open.addEventListener("click", () => openBook(book));

    const remove = document.createElement("button");
    remove.className = "secondary-btn";
    remove.textContent = "Listeden çıkar";
    remove.addEventListener("click", () => {
      lists[currentList] = lists[currentList].filter(item => item !== book.title);
      saveData(STORAGE.lists, lists);
      renderPersonalList();
      updateStats();
    });

    const actions = document.createElement("div");
    actions.className = "book-actions";
    actions.append(open, remove);
    info.appendChild(actions);
    card.appendChild(info);
    container.appendChild(card);
  });
}

document.getElementById("endingForm").addEventListener("submit", event => {
  event.preventDefault();

  const book = document.getElementById("endingBook").value.trim();
  const title = document.getElementById("endingTitle").value.trim();
  const content = document.getElementById("endingText").value.trim();

  if (!book || !title || !content) return;

  endings.unshift({
    id: Date.now(),
    book,
    title,
    content
  });

  saveData(STORAGE.endings, endings);
  event.target.reset();
  renderEndings();
  updateStats();
});

function renderEndings() {
  const container = document.getElementById("endingList");
  container.innerHTML = "";

  endings.forEach(ending => {
    const card = document.createElement("article");
    card.className = "ending-card";

    const book = document.createElement("p");
    book.textContent = "Kitap: " + ending.book;

    const title = document.createElement("h3");
    title.textContent = ending.title;

    const content = document.createElement("p");
    content.textContent = ending.content;

    const remove = document.createElement("button");
    remove.className = "secondary-btn";
    remove.textContent = "Sil";
    remove.addEventListener("click", () => {
      endings = endings.filter(item => item.id !== ending.id);
      saveData(STORAGE.endings, endings);
      renderEndings();
      updateStats();
    });

    card.append(book, title, content, remove);
    container.appendChild(card);
  });
}

document.getElementById("saveProfile").addEventListener("click", () => {
  profile.name = document.getElementById("profileName").value.trim();
  profile.bio = document.getElementById("profileBio").value.trim();
  profile.public = document.getElementById("publicProfile").checked;

  if (saveData(STORAGE.profile, profile)) {
    document.getElementById("profileMessage").textContent = "Profil bilgilerin kaydedildi.";
  }
});

document.getElementById("profileUpload").addEventListener("change", event => {
  const file = event.target.files[0];
  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Lütfen bir görsel dosyası seç.");
    return;
  }

  if (file.size > 1024 * 1024) {
    alert("Profil fotoğrafı 1 MB'dan küçük olmalı.");
    return;
  }

  const reader = new FileReader();

  reader.onload = () => {
    profile.image = reader.result;
    document.getElementById("profileImage").src = profile.image;
    saveData(STORAGE.profile, profile);
  };

  reader.readAsDataURL(file);
});

function loadProfile() {
  document.getElementById("profileName").value = profile.name || "";
  document.getElementById("profileBio").value = profile.bio || "";
  document.getElementById("publicProfile").checked = !!profile.public;

  if (profile.image) {
    document.getElementById("profileImage").src = profile.image;
  }
}

function updateStats() {
  document.getElementById("readCount").textContent = lists.read.length;
  document.getElementById("wordCount").textContent = savedWords.length;
  document.getElementById("endingCount").textContent = endings.length;
}

document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("navMenu").classList.toggle("open");
});

document.querySelectorAll("#navMenu a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navMenu").classList.remove("open");
  });
});

// İlk açılışta verileri ve ekranları yükle.
showBooks(books);
renderWords();
renderPersonalList();
renderEndings();
loadProfile();
updateStats();
