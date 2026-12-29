
const books = [
  { id: 1, title: "Suç ve Ceza", author: "Fyodor Dostoyevski", category: "Dünya Klasikleri", isbn: "9786052237403", description: "İnsan psikolojisini, vicdanı ve ahlaki sorgulamaları ele alan unutulmaz bir roman.", text: "Bir insanın hayatı boyunca verdiği kararlar, onun dünyasını yeniden şekillendirebilir. İnsan bazen kendi düşüncelerinin içinde kaybolur. Vicdanı, geçmişi ve geleceği arasında bir yol arar.\n\nBu bölüm, Suç ve Ceza'nın tam metni değil, uygulamanın okuma özelliklerini denemek için hazırlanmış örnek bir metindir." },
  { id: 2, title: "Çalıkuşu", author: "Reşat Nuri Güntekin", category: "Türk Klasikleri", isbn: "9789751000014", description: "Feride'nin Anadolu'da geçen yaşamını ve değişimini anlatan klasik roman.", text: "Bazen insan, alıştığı yerlerden uzaklaşınca kendini daha iyi tanır. Yeni insanlar, yeni yollar ve beklenmedik karşılaşmalar hayatın yönünü değiştirebilir.\n\nBu bölüm, kitabın tam metni değil, uygulama için hazırlanmış örnek bir metindir." },
  { id: 3, title: "Kürk Mantolu Madonna", author: "Sabahattin Ali", category: "Türk Klasikleri", isbn: "9789753638029", description: "İnsan ilişkileri, yalnızlık ve sevgi üzerine etkileyici bir roman.", text: "İnsan bazen kalabalıkların arasında bile kendini yalnız hisseder. Söyleyemediği cümleler, içinde sakladığı düşünceler ve hatıralar onun dünyasını oluşturur.\n\nBu bölüm, kitabın tam metni değil, uygulama için hazırlanmış örnek bir metindir." },
  { id: 4, title: "Sefiller", author: "Victor Hugo", category: "Dünya Klasikleri", isbn: "9786053608457", description: "Adalet, merhamet ve insanlık üzerine güçlü bir eser.", text: "İnsan hayatı boyunca hatalar yapabilir. Önemli olan, geçmişin gölgesinden çıkıp daha iyi bir insan olabilmek için çabalamaktır.\n\nBu bölüm, kitabın tam metni değil, uygulama için hazırlanmış örnek bir metindir." },
  { id: 5, title: "Mai ve Siyah", author: "Halit Ziya Uşaklıgil", category: "Türk Klasikleri", isbn: "9789754589020", description: "Hayaller ve gerçekler arasındaki mücadeleyi anlatır.", text: "Hayaller bazen insanı ileriye taşır. Ancak hayat, her zaman beklediğimiz gibi ilerlemez. İnsan umutlarıyla gerçekler arasında kendine bir yol bulmaya çalışır.\n\nBu bölüm, kitabın tam metni değil, uygulama için hazırlanmış örnek bir metindir." },
  { id: 6, title: "Savaş ve Barış", author: "Lev Tolstoy", category: "Dünya Klasikleri", isbn: "9786053322347", description: "Savaşın ve barışın insan yaşamındaki etkilerini işler.", text: "Tarih yalnızca büyük olaylardan oluşmaz. Her olayın ardında sıradan insanların hayatları, umutları ve seçimleri vardır.\n\nBu bölüm, kitabın tam metni değil, uygulama için hazırlanmış örnek bir metindir." },
  { id: 7, title: "İnce Memed", author: "Yaşar Kemal", category: "Türk Klasikleri", isbn: "9789750807143", description: "Özgürlük ve adalet arayışını anlatan önemli bir eser.", text: "İnsan bazen haksızlık karşısında sessiz kalmak istemez. Özgürlük düşüncesi, onun en büyük umudu hâline gelir.\n\nBu bölüm, kitabın tam metni değil, uygulama için hazırlanmış örnek bir metindir." },
  { id: 8, title: "Dönüşüm", author: "Franz Kafka", category: "Dünya Klasikleri", isbn: "9786053322347", description: "Bireyin toplumla ve kendisiyle ilişkisini sorgulayan eser.", text: "İnsan kendisini anlamakta bazen zorlanır. Çevresindeki insanların beklentileri ile kendi düşünceleri arasında sıkışabilir.\n\nBu bölüm, kitabın tam metni değil, uygulama için hazırlanmış örnek bir metindir." },
  { id: 9, title: "Aşk-ı Memnu", author: "Halit Ziya Uşaklıgil", category: "Türk Klasikleri", isbn: "9789754589037", description: "Aşk, aile ve toplumsal ilişkiler üzerine bir roman.", text: "İnsan ilişkilerinde söylenmeyen sözler, bazen söylenenlerden daha büyük anlamlar taşır. Duygular, kararlar ve beklentiler hayatı karmaşıklaştırabilir.\n\nBu bölüm, kitabın tam metni değil, uygulama için hazırlanmış örnek bir metindir." },
  { id: 10, title: "Küçük Prens", author: "Antoine de Saint-Exupéry", category: "Çocuk ve Gençlik", isbn: "9786053322347", description: "Dostluk, sevgi ve hayata farklı gözlerle bakmak üzerine bir eser.", text: "Dünyayı anlamak için bazen alıştığımız bakış açısının dışına çıkmamız gerekir. Küçük ayrıntılar, hayatın en değerli anlamlarını saklayabilir.\n\nBu bölüm, kitabın tam metni değil, uygulama için hazırlanmış örnek bir metindir." }
];

const dictionary = {
  "müphem": { meaning: "Açık ve belirgin olmayan, belirsiz.", synonym: "Belirsiz, kapalı.", example: "Aklında müphem düşünceler vardı." },
  "tefekkür": { meaning: "Bir konu üzerinde derin düşünme.", synonym: "Düşünme, fikir yürütme.", example: "Uzun bir tefekkür sürecine girdi." },
  "mütereddit": { meaning: "Kararsız, tereddüt eden.", synonym: "Kararsız, çekingen.", example: "Mütereddit bir şekilde cevap verdi." },
  "sükûnet": { meaning: "Sessizlik, dinginlik ve sakinlik.", synonym: "Huzur, dinginlik.", example: "Odanın içinde derin bir sükûnet vardı." },
  "ihtimam": { meaning: "Özen gösterme, dikkat etme.", synonym: "Özen, dikkat.", example: "İşini büyük bir ihtimamla yaptı." },
  "mukadderat": { meaning: "Kader, alın yazısı.", synonym: "Kader, yazgı.", example: "Mukadderatını değiştirmek istiyordu." },
  "mütevazı": { meaning: "Alçak gönüllü.", synonym: "Alçak gönüllü, gösterişsiz.", example: "Mütevazı bir insandı." },
  "naif": { meaning: "Saf, içten ve incelikli.", synonym: "İçten, saf.", example: "Naif bir düşünceye sahipti." },
  "melankoli": { meaning: "Hüzünlü ve düşünceli ruh hâli.", synonym: "Hüzün, keder.", example: "İçini tatlı bir melankoli kapladı." },
  "mütemadiyen": { meaning: "Sürekli olarak, aralıksız.", synonym: "Durmadan, sürekli.", example: "Mütemadiyen kitap okuyordu." }
};

const getData = (key, fallback) => {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
};

let words = getData("klasikOkumaWords", []);
let lists = getData("klasikOkumaLists", { later: [], reading: [], read: [] });
let endings = getData("klasikOkumaEndings", []);
let profile = getData("klasikOkumaProfile", { name: "", bio: "", photo: "" });
let progress = getData("klasikOkumaProgress", {});
let notes = getData("klasikOkumaNotes", {});
let currentBook = null;
let currentWord = "";

function saveData() {
  localStorage.setItem("klasikOkumaWords", JSON.stringify(words));
  localStorage.setItem("klasikOkumaLists", JSON.stringify(lists));
  localStorage.setItem("klasikOkumaEndings", JSON.stringify(endings));
  localStorage.setItem("klasikOkumaProfile", JSON.stringify(profile));
  localStorage.setItem("klasikOkumaProgress", JSON.stringify(progress));
  localStorage.setItem("klasikOkumaNotes", JSON.stringify(notes));
}

function showPage(id) {
  document.querySelectorAll(".page").forEach(page => page.classList.remove("active"));
  const page = document.getElementById(id);
  if (page) page.classList.add("active");

  if (id === "home") renderHome();
  if (id === "library") renderBooks();
  if (id === "vocabulary") renderWords();
  if (id === "lists") renderLists("later");
  if (id === "notes") renderNotes();
  if (id === "endings") renderEndings();
  if (id === "profile") renderProfile();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function bookCover(book) {
  return `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`;
}

function bookCard(book) {
  return `
    <article class="book-card">
      <img class="book-cover" src="${bookCover(book)}" alt="${escapeHTML(book.title)} kapak"
        onerror="this.src='https://placehold.co/300x420/f0e5d9/5b1825?text=Kitap'">
      <div class="book-info">
        <h3>${escapeHTML(book.title)}</h3>
        <p>${escapeHTML(book.author)}</p>
        <p>${escapeHTML(book.category)}</p>
        <button onclick="openBook(${book.id})">Kitabı İncele</button>
      </div>
    </article>`;
}

function renderBooks() {
  const search = document.getElementById("searchInput")?.value.toLocaleLowerCase("tr") || "";
  const active = document.querySelector(".filters button.active")?.dataset.category || "Tümü";

  const filtered = books.filter(book => {
    const matchesSearch = `${book.title} ${book.author}`.toLocaleLowerCase("tr").includes(search);
    const matchesCategory = active === "Tümü" || book.category === active;
    return matchesSearch && matchesCategory;
  });

  document.getElementById("bookGrid").innerHTML = filtered.map(bookCard).join("") || "<p>Aradığın kitap bulunamadı.</p>";
}

function renderCategories() {
  const categories = ["Tümü", ...new Set(books.map(book => book.category))];
  document.getElementById("categoryFilters").innerHTML = categories.map((category, index) =>
    `<button data-category="${escapeHTML(category)}" class="${index === 0 ? "active" : ""}" onclick="selectCategory(this)">${escapeHTML(category)}</button>`
  ).join("");
}

function selectCategory(button) {
  document.querySelectorAll(".filters button").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  renderBooks();
}

function renderHome() {
  document.getElementById("featuredBooks").innerHTML = books.slice(0, 4).map(bookCard).join("");
  document.getElementById("statRead").textContent = lists.read.length;
  document.getElementById("statWords").textContent = words.length;
  document.getElementById("statNotes").textContent = Object.values(notes).filter(note => note.trim()).length;
}

function openBook(id) {
  currentBook = books.find(book => book.id === id);
  if (!currentBook) return;

  document.getElementById("readerTitle").textContent = currentBook.title;
  document.getElementById("readerAuthor").textContent = currentBook.author;
  document.getElementById("readerCategory").textContent = currentBook.category;

  const markedText = currentBook.text.replace(
    /\b(müphem|tefekkür|mütereddit|sükûnet|ihtimam|mukadderat|mütevazı|naif|melankoli|mütemadiyen)\b/gi,
    match => `<span class="word" onclick="showWord('${match.toLocaleLowerCase("tr")}')">${match}</span>`
  );

  document.getElementById("readerContent").innerHTML = markedText;
  document.getElementById("bookNote").value = notes[currentBook.id] || "";

  const saved = progress[currentBook.id] || { page: 1, total: 100 };
  document.getElementById("pageInput").value = saved.page;
  document.getElementById("totalPages").value = saved.total;
  updateProgress();

  showPage("reader");
}

function updateProgress() {
  const page = Number(document.getElementById("pageInput").value) || 1;
  const total = Math.max(1, Number(document.getElementById("totalPages").value) || 1);
  const percent = Math.min(100, Math.round(page / total * 100));

  document.getElementById("progressText").textContent = `%${percent}`;
  document.getElementById("progressBar").style.width = `${percent}%`;
}

function saveProgress() {
  if (!currentBook) return;

  const total = Math.max(1, Number(document.getElementById("totalPages").value) || 1);
  const page = Math.min(total, Math.max(1, Number(document.getElementById("pageInput").value) || 1));

  progress[currentBook.id] = { page, total };
  document.getElementById("pageInput").value = page;
  saveData();
  updateProgress();
  alert("Okuma ilerlemen kaydedildi.");
}

function addCurrentToList(type) {
  if (!currentBook) return;

  Object.keys(lists).forEach(key => {
    lists[key] = lists[key].filter(id => id !== currentBook.id);
  });

  lists[type].push(currentBook.id);
  saveData();
  alert("Kitaplığın güncellendi.");
}

function renderLists(type) {
  const labels = { later: "Sonra okuyacağım", reading: "Okuyorum", read: "Okuduklarım" };
  const container = document.getElementById("personalBookList");
  if (!container) return;

  container.innerHTML = (lists[type] || []).map(id => books.find(book => book.id === id)).filter(Boolean).map(book => `
    <div>
      ${bookCard(book)}
      <button class="remove-btn" onclick="removeFromList(${book.id}, '${type}')">Listeden çıkar</button>
    </div>
  `).join("") || `<p>${labels[type]} listende henüz kitap yok.</p>`;
}

function removeFromList(id, type) {
  lists[type] = lists[type].filter(bookId => bookId !== id);
  saveData();
  renderLists(type);
}

function showWord(word) {
  currentWord = word.toLocaleLowerCase("tr");
  const entry = dictionary[currentWord];

  document.getElementById("popupWord").textContent = currentWord;
  document.getElementById("popupMeaning").textContent = entry ? `Anlamı: ${entry.meaning}` : "Bu kelime için henüz açıklama eklenmemiş.";
  document.getElementById("popupSynonym").textContent = entry ? `Eş anlamlıları: ${entry.synonym}` : "";
  document.getElementById("popupExample").textContent = entry ? `Örnek: ${entry.example}` : "";
  document.getElementById("wordPopup").classList.add("show");
}

function closeWordPopup() {
  document.getElementById("wordPopup").classList.remove("show");
}

function savePopupWord() {
  if (!currentWord || words.some(item => item.word === currentWord)) return alert("Bu kelime zaten defterinde.");

  const entry = dictionary[currentWord] || { meaning: "Anlamı henüz eklenmedi.", synonym: "", example: "" };
  words.push({ word: currentWord, ...entry });
  saveData();
  renderWords();
  closeWordPopup();
  alert("Kelime defterine eklendi.");
}

function addManualWord() {
  const word = document.getElementById("manualWord").value.trim();
  const meaning = document.getElementById("manualMeaning").value.trim();

  if (!word || !meaning) return alert("Kelimeyi ve anlamını yazmalısın.");
  if (words.some(item => item.word.toLocaleLowerCase("tr") === word.toLocaleLowerCase("tr"))) return alert("Bu kelime zaten kayıtlı.");

  words.push({ word, meaning, synonym: "", example: "" });
  saveData();
  document.getElementById("manualWord").value = "";
  document.getElementById("manualMeaning").value = "";
  renderWords();
}

function renderWords() {
  const container = document.getElementById("wordList");
  if (!container) return;

  container.innerHTML = words.map((item, index) => `
    <article class="word-card">
      <h3>${escapeHTML(item.word)}</h3>
      <p><strong>Anlamı:</strong> ${escapeHTML(item.meaning)}</p>
      <p><strong>Eş anlamlı:</strong> ${escapeHTML(item.synonym || "Eklenmemiş")}</p>
      <p><strong>Örnek:</strong> ${escapeHTML(item.example || "Eklenmemiş")}</p>
      <button onclick="removeWord(${index})">Sil</button>
    </article>
  `).join("") || "<p>Henüz kelime eklemedin.</p>";
}

function removeWord(index) {
  words.splice(index, 1);
  saveData();
  renderWords();
}

function saveBookNote() {
  if (!currentBook) return;

  notes[currentBook.id] = document.getElementById("bookNote").value;
  saveData();
  alert("Notun kaydedildi.");
}

function renderNotes() {
  const container = document.getElementById("allNotes");
  container.innerHTML = books.filter(book => notes[book.id]?.trim()).map(book => `
    <article class="note-card">
      <h3>${escapeHTML(book.title)}</h3>
      <p>${escapeHTML(notes[book.id])}</p>
      <button onclick="openBook(${book.id})">Kitaba dön</button>
    </article>
  `).join("") || "<p>Henüz okuma notun yok.</p>";
}

function addEnding() {
  const book = document.getElementById("endingBook").value.trim();
  const title = document.getElementById("endingTitle").value.trim();
  const text = document.getElementById("endingText").value.trim();

  if (!book || !title || !text) return alert("Lütfen tüm alanları doldur.");

  endings.unshift({ book, title, text, date: new Date().toLocaleDateString("tr-TR") });
  saveData();

  document.getElementById("endingBook").value = "";
  document.getElementById("endingTitle").value = "";
  document.getElementById("endingText").value = "";

  renderEndings();
}

function renderEndings() {
  const container = document.getElementById("endingList");
  if (!container) return;

  container.innerHTML = endings.map((item, index) => `
    <article class="ending-card">
      <p>${escapeHTML(item.book)} · ${escapeHTML(item.date)}</p>
      <h3>${escapeHTML(item.title)}</h3>
      <p>${escapeHTML(item.text)}</p>
      <button onclick="deleteEnding(${index})">Sil</button>
    </article>
  `).join("") || "<p>Henüz alternatif son yazılmamış.</p>";
}

function deleteEnding(index) {
  endings.splice(index, 1);
  saveData();
  renderEndings();
}

function saveProfile() {
  profile.name = document.getElementById("profileName").value.trim();
  profile.bio = document.getElementById("profileBio").value.trim();
  saveData();
  alert("Profilin kaydedildi.");
}

function renderProfile() {
  document.getElementById("profileName").value = profile.name || "";
  document.getElementById("profileBio").value = profile.bio || "";
  document.getElementById("profileImage").src = profile.photo || "https://placehold.co/120x120?text=Profil";

  document.getElementById("profileStats").innerHTML = `
    <article class="stat-card"><strong>${lists.read.length}</strong><span>Okunan kitap</span></article>
    <article class="stat-card"><strong>${words.length}</strong><span>Kelime</span></article>
    <article class="stat-card"><strong>${endings.length}</strong><span>Alternatif son</span></article>
  `;
}

document.getElementById("photoInput").addEventListener("change", event => {
  const file = event.target.files[0];
  if (!file) return;

  if (!file.type.startsWith("image/")) return alert("Lütfen bir resim dosyası seç.");
  if (file.size > 1024 * 1024) return alert("Fotoğraf 1 MB'dan küçük olmalı.");

  const reader = new FileReader();
  reader.onload = () => {
    profile.photo = reader.result;
    saveData();
    document.getElementById("profileImage").src = profile.photo;
  };
  reader.readAsDataURL(file);
});

document.getElementById("searchInput").addEventListener("input", renderBooks);
document.getElementById("pageInput").addEventListener("input", updateProgress);
document.getElementById("totalPages").addEventListener("input", updateProgress);
document.getElementById("savePopupWord").addEventListener("click", savePopupWord);

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

renderCategories();
renderBooks();
renderHome();
saveData();
