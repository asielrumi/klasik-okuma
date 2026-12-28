
const books = [
  { title: "Suç ve Ceza", author: "Fyodor Dostoyevski", category: "Dünya Klasikleri" },
  { title: "Çalıkuşu", author: "Reşat Nuri Güntekin", category: "Türk Klasikleri" },
  { title: "Kürk Mantolu Madonna", author: "Sabahattin Ali", category: "Türk Klasikleri" },
  { title: "Sefiller", author: "Victor Hugo", category: "Dünya Klasikleri" },
  { title: "Mai ve Siyah", author: "Halit Ziya Uşaklıgil", category: "Türk Klasikleri" },
  { title: "Savaş ve Barış", author: "Lev Tolstoy", category: "Dünya Klasikleri" },
  { title: "İnce Memed", author: "Yaşar Kemal", category: "Türk Klasikleri" },
  { title: "Dönüşüm", author: "Franz Kafka", category: "Dünya Klasikleri" },
  { title: "Aşk-ı Memnu", author: "Halit Ziya Uşaklıgil", category: "Türk Klasikleri" },
  { title: "Küçük Prens", author: "Antoine de Saint-Exupéry", category: "Dünya Klasikleri" }
];

const bookContainer = document.querySelector(".books");

function showBooks(list) {
  bookContainer.innerHTML = "";

  if (list.length === 0) {
    bookContainer.innerHTML = "<p>Aradığın kitap bulunamadı.</p>";
    return;
  }

  list.forEach(book => {
    const article = document.createElement("article");
    article.innerHTML = `
      <h3>${book.title}</h3>
      <p>${book.author}</p>
      <small>${book.category}</small>
    `;
    bookContainer.appendChild(article);
  });
}

const searchInput = document.createElement("input");
searchInput.placeholder = "Kitap veya yazar ara...";
searchInput.id = "bookSearch";
searchInput.style.cssText = "padding:12px;width:80%;max-width:450px;margin:25px auto;border:1px solid #8b5960;border-radius:8px;display:block;font-size:16px";

document.querySelector("#kutuphane").insertBefore(searchInput, bookContainer);

let selectedCategory = "Tümü";

const filterContainer = document.createElement("div");
filterContainer.style.cssText = "text-align:center;margin:20px";

["Tümü", "Türk Klasikleri", "Dünya Klasikleri"].forEach(category => {
  const button = document.createElement("button");
  button.textContent = category;
  button.style.cssText = "padding:10px 16px;margin:5px;border:0;border-radius:20px;background:#5b1825;color:white;cursor:pointer";
  button.addEventListener("click", () => {
    selectedCategory = category;
    filterBooks();
  });
  filterContainer.appendChild(button);
});

document.querySelector("#kutuphane").insertBefore(filterContainer, bookContainer);

function filterBooks() {
  const search = searchInput.value.toLocaleLowerCase("tr-TR");

  const filtered = books.filter(book => {
    const matchesSearch =
      book.title.toLocaleLowerCase("tr-TR").includes(search) ||
      book.author.toLocaleLowerCase("tr-TR").includes(search);

    const matchesCategory =
      selectedCategory === "Tümü" || book.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  showBooks(filtered);
}

searchInput.addEventListener("input", filterBooks);

showBooks(books);
