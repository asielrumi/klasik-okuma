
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
    cover: ""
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
    cover: ""
  },
  {
    title: "Mai ve Siyah",
    author: "Halit Ziya Uşaklıgil",
    category: "Türk Klasikleri",
    cover: "https://covers.openlibrary.org/b/olid/OL35654627M-L.jpg"
  },
  {
    title: "Savaş ve Barış",
    author: "Lev Tolstoy",
    category: "Dünya Klasikleri",
    cover: ""
  },
  {
    title: "İnce Memed",
    author: "Yaşar Kemal",
    category: "Türk Klasikleri",
    cover: ""
  },
  {
    title: "Dönüşüm",
    author: "Franz Kafka",
    category: "Dünya Klasikleri",
    cover: "https://covers.openlibrary.org/b/olid/OL35425051M-L.jpg"
  },
  {
    title: "Aşk-ı Memnu",
    author: "Halit Ziya Uşaklıgil",
    category: "Türk Klasikleri",
    cover: "https://covers.openlibrary.org/b/olid/OL32199973M-L.jpg"
  },
  {
    title: "Küçük Prens",
    author: "Antoine de Saint-Exupéry",
    category: "Dünya Klasikleri",
    cover: "https://covers.openlibrary.org/b/olid/OL35376534M-L.jpg"
  }
];

const bookContainer = document.querySelector(".books");
const readingSection = document.querySelector("#okuma");
const librarySection = document.querySelector("#kutuphane");
const wordList = document.querySelector("#wordList");

let selectedCategory = "Tümü";
let selectedWord = "";

const dictionary = {
  "mütereddit": {
    meaning: "Karar vermekte zorlanan, tereddüt eden.",
    synonym: "Kararsız",
    example: "Mütereddit bir şekilde kapının önünde bekledi."
  },
  "müphem": {
    meaning: "Açık ve belirgin olmayan, anlaşılması güç.",
    synonym: "Belirsiz",
    example: "Olayın bazı yönleri hâlâ müphemdi."
  },
  "mütevazı": {
    meaning: "Gösterişten uzak, alçak gönüllü.",
    synonym: "Alçak gönüllü",
    example: "Oldukça mütevazı bir insandı."
  },
  "tefekkür": {
    meaning: "Bir konu üzerinde derinlemesine düşünme.",
    synonym: "Düşünme",
    example: "Uzun bir tefekkür sürecine girdi."
  },
  "sükûnet": {
    meaning: "Sessizlik ve huzurlu sakinlik.",
    synonym: "Sakinlik",
    example: "Evin içinde derin bir sükûnet vardı."
  },
  "ihtimam": {
    meaning: "Bir işe özen ve dikkat gösterme.",
    synonym: "Özen",
    example: "Kitaplarını büyük bir ihtimamla korurdu."
  },
  "mukadderat": {
    meaning: "Olacağı önceden belirlenmiş kabul edilen olaylar.",
    synonym: "Kader",
    example: "İnsan bazen mukadderatını değiştiremeyeceğini düşünür."
  }
};

// Örnek metin. Bu metin herhangi bir kitabın orijinal bölümü değildir.
const sampleText = `
<p>Akşamın sessizliği yavaşça şehrin üzerine çökmüştü.
Genç adam, pencerenin kenarında oturmuş, geçmişini
düşünüyordu. İçinde tarif edemediği bir <span class="clickable-word" data-word="müphem">müphem</span>
duygu vardı.</p>

<p>Bir süre sonra derin bir <span class="clickable-word" data-word="tefekkür">tefekkür</span>
içine daldı. Hayatının bundan sonraki yolunu seçmekte
<span class="clickable-word" data-word="mütereddit">mütereddit</span> davranıyordu.
Dışarıdaki <span class="clickable-word" data-word="sükûnet">sükûnet</span>,
düşüncelerini daha da belirginleştiriyordu.</p>

<p>Masasının üzerindeki eski defteri aldı. Sayfalarını
büyük bir <span class="clickable-word" data-word="ihtimam">ihtimam</span> ile çevirdi.
İnsan, bazen kendi <span class="clickable-word" data-word="mukadderat">mukadderat</span>
üzerine düşünürken geçmişteki küçük kararların
önemini daha iyi anlıyordu.</p>

<p>Sonunda kendisine karşı daha <span class="clickable-word" data-word="mütevazı">mütevazı</span>
olması gerektiğini fark etti. Yeni bir başlangıç için
henüz geç değildi.</p>
`;

function showBooks(list) {
  bookContainer.innerHTML = "";

  if (list.length === 0) {
    bookContainer.innerHTML = "<p>Aradığın kitap bulunamadı.</p>";
    return;
  }

  list.forEach(book => {
    const article = document.createElement("article");
    article.className = "book-card";

    const img = document.createElement("img");
    img.alt = book.title + " kitap kapağı";
    img.className = "book-cover";

    if (book.cover) {
      img.src = book.cover;
    } else {
      img.src = "https://placehold.co/160x230/f0e5d7/5b1825?text=Kitap";
    }

    const title = document.createElement("h3");
    title.textContent = book.title;

    const author = document.createElement("p");
    author.textContent = book.author;

    const category = document.createElement("small");
    category.textContent = book.category;

    const button = document.createElement("button");
    button.className = "primary-button";
    button.textContent = "Okuma ekranını aç";
    button.addEventListener("click", () => openBook(book));

    article.append(img, title, author, category, button);
    bookContainer.appendChild(article);
  });
}

// Kitap arama alanı
const searchInput = document.createElement("input");
searchInput.placeholder = "Kitap veya yazar ara...";
searchInput.id = "bookSearch";

librarySection.insertBefore(searchInput, bookContainer);

// Kategori filtreleri
const filterContainer = document.createElement("div");
filterContainer.className = "filter-container";

["Tümü", "Türk Klasikleri", "Dünya Klasikleri"].forEach(category => {
  const button = document.createElement("button");
  button.textContent = category;
  button.className = "filter-button";

  button.addEventListener("click", () => {
    selectedCategory = category;
    filterBooks();
  });

  filterContainer.appendChild(button);
});

librarySection.insertBefore(filterContainer, bookContainer);

function filterBooks() {
  const search = searchInput.value.toLocaleLowerCase("tr-TR");

  const filtered = books.filter(book => {
    const matchesSearch =
      book.title.toLocaleLowerCase("tr-TR").includes(search) ||
      book.author.toLocaleLowerCase("tr-TR").includes(search);

    const matchesCategory =
      selectedCategory === "Tümü" ||
      book.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  showBooks(filtered);
}

searchInput.addEventListener("input", filterBooks);

// Kitap okuma ekranı
function openBook(book) {
  document.querySelector("#readingTitle").textContent = book.title;
  document.querySelector("#readingAuthor").textContent = book.author;
  document.querySelector("#readingText").innerHTML = sampleText;

  librarySection.hidden = true;
  readingSection.hidden = false;

  document.querySelector("#wordPopup").hidden = true;
  readingSection.scrollIntoView({ behavior: "smooth" });
}

document.querySelector("#backToLibrary").addEventListener("click", () => {
  readingSection.hidden = true;
  librarySection.hidden = false;
  document.querySelector("#wordPopup").hidden = true;
  librarySection.scrollIntoView({ behavior: "smooth" });
});

// Kelimeye tıklama
document.querySelector("#readingText").addEventListener("click", event => {
  const wordElement = event.target.closest(".clickable-word");

  if (!wordElement) return;

  const word = wordElement.dataset.word;
  const info = dictionary[word];

  if (!info) return;

  selectedWord = word;

  document.querySelector("#popupWord").textContent = word;
  document.querySelector("#popupMeaning").textContent = info.meaning;
  document.querySelector("#popupSynonym").textContent = info.synonym;
  document.querySelector("#popupExample").textContent = info.example;
  document.querySelector("#saveMessage").textContent = "";

  const savedWords = getSavedWords();

  document.querySelector("#saveWord").textContent =
    savedWords.some(item => item.word === word)
      ? "Kelime defterimde kayıtlı"
      : "Kelime defterime ekle";

  document.querySelector("#wordPopup").hidden = false;
});

// Kelime penceresini kapatma
document.querySelector("#closePopup").addEventListener("click", () => {
  document.querySelector("#wordPopup").hidden = true;
});

// Kelime defteri kayıtlarını alma
function getSavedWords() {
  try {
    return JSON.parse(localStorage.getItem("klasikOkumaWords")) || [];
  } catch {
    return [];
  }
}

// Kelimeyi deftere kaydetme
document.querySelector("#saveWord").addEventListener("click", () => {
  const savedWords = getSavedWords();

  if (savedWords.some(item => item.word === selectedWord)) {
    document.querySelector("#saveMessage").textContent =
      "Bu kelime zaten defterinde kayıtlı.";
    return;
  }

  savedWords.push({
    word: selectedWord,
    ...dictionary[selectedWord]
  });

  localStorage.setItem("klasikOkumaWords", JSON.stringify(savedWords));

  document.querySelector("#saveMessage").textContent =
    "Kelime defterine eklendi!";

  document.querySelector("#saveWord").textContent =
    "Kelime defterimde kayıtlı";

  showSavedWords();
});

// Kelime defterini gösterme
function showSavedWords() {
  const savedWords = getSavedWords();
  wordList.innerHTML = "";

  if (savedWords.length === 0) {
    wordList.innerHTML =
      "<p class='empty-message'>Henüz kelime eklemedin. Okuma ekranından kelime ekleyebilirsin.</p>";
    return;
  }

  savedWords.forEach(item => {
    const card = document.createElement("article");
    card.className = "word-card";

    const title = document.createElement("h3");
    title.textContent = item.word;

    const meaning = document.createElement("p");
    meaning.textContent = item.meaning;

    const synonym = document.createElement("p");
    synonym.textContent = "Eş anlamlı: " + item.synonym;

    const removeButton = document.createElement("button");
    removeButton.className = "remove-button";
    removeButton.textContent = "Defterden sil";

    removeButton.addEventListener("click", () => {
      const updatedWords = getSavedWords().filter(
        word => word.word !== item.word
      );

      localStorage.setItem(
        "klasikOkumaWords",
        JSON.stringify(updatedWords)
      );

      showSavedWords();
    });

    card.append(title, meaning, synonym, removeButton);
    wordList.appendChild(card);
  });
}

showSavedWords();
showBooks(books);
