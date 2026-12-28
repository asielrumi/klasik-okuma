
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

function showBooks(list) {
  bookContainer.innerHTML = "";

  if (list.length === 0) {
    bookContainer.innerHTML = "<p>Aradığın kitap bulunamadı.</p>";
    return;
  }

  list.forEach(book => {
    const article = document.createElement("article");

    article.style.cssText =
      "background:white;padding:18px;margin:12px;border-radius:12px;text-align:center;box-shadow:0 3px 12px rgba(0,0,0,0.1);";

    const img = document.createElement("img");
    img.alt = book.title + " kitap kapağı";
    img.style.cssText =
      "width:160px;height:230px;object-fit:cover;border-radius:8px;";

    const title = document.createElement("h3");
    title.textContent = book.title;

    const author = document.createElement("p");
    author.textContent = book.author;

    const category = document.createElement("small");
    category.textContent = book.category;

    article.append(img, title, author, category);
    bookContainer.appendChild(article);

    const specialBooks = [
      "Çalıkuşu",
      "Savaş ve Barış",
      "Sefiller",
      "İnce Memed"
    ];

    if (specialBooks.includes(book.title)) {
      const query = encodeURIComponent(
        "intitle:" + book.title + " inauthor:" + book.author
      );

      fetch("https://www.googleapis.com/books/v1/volumes?q=" + query)
        .then(response => response.json())
        .then(data => {
          const result = data.items?.find(
            item => item.volumeInfo?.imageLinks?.thumbnail
          );

          if (result) {
            img.src = result.volumeInfo.imageLinks.thumbnail
              .replace("http://", "https://");
          } else {
            img.alt = book.title + " kapağı bulunamadı";
          }
        })
        .catch(() => {
          img.alt = book.title + " kapağı yüklenemedi";
        });
    } else if (book.cover) {
      img.src = book.cover;
    } else {
      img.alt = book.title + " kapak görseli yok";
    }

    img.onerror = () => {
      img.alt = book.title + " kapak görseli yüklenemedi";
    };
  });
}

const searchInput = document.createElement("input");
searchInput.placeholder = "Kitap veya yazar ara...";
searchInput.id = "bookSearch";
searchInput.style.cssText =
  "padding:12px;width:80%;max-width:450px;margin:25px auto;border:1px solid #8b5960;border-radius:8px;display:block;font-size:16px";

document.querySelector("#kutuphane").insertBefore(
  searchInput,
  bookContainer
);

let selectedCategory = "Tümü";

const filterContainer = document.createElement("div");
filterContainer.style.cssText = "text-align:center;margin:20px";

["Tümü", "Türk Klasikleri", "Dünya Klasikleri"].forEach(category => {
  const button = document.createElement("button");
  button.textContent = category;
  button.style.cssText =
    "padding:10px 16px;margin:5px;border:0;border-radius:20px;background:#5b1825;color:white;cursor:pointer";

  button.addEventListener("click", () => {
    selectedCategory = category;
    filterBooks();
  });

  filterContainer.appendChild(button);
});

document.querySelector("#kutuphane").insertBefore(
  filterContainer,
  bookContainer
);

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

showBooks(books);
