import { useState, useEffect } from "react";

function BookForm({ addBook, updateBook, selectedBook }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [status, setStatus] = useState("Okunacak");
  const [totalPages, setTotalPages] = useState("");
  const [readPages, setReadPages] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    if (selectedBook) {
      setTitle(selectedBook.title);
      setAuthor(selectedBook.author);
      setStatus(selectedBook.status);
      setTotalPages(selectedBook.totalPages);
      setReadPages(selectedBook.readPages);
      setEditId(selectedBook.id);
    }
  }, [selectedBook]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !author || !totalPages) return;

    const bookData = {
      title,
      author,
      totalPages: Number(totalPages),
      readPages: Number(readPages),
      status,
    };

    if (editId) {
      updateBook({ id: editId, ...bookData });
      setEditId(null);
    } else {
      addBook(bookData);
    }

    // form reset
    setTitle("");
    setAuthor("");
    setStatus("Okunacak");
    setTotalPages("");
    setReadPages("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        alignItems: "center",
        marginBottom: "20px",
      }}
    >
      {/* 1. satır: Kitap Adı | Yazar */}
      <div style={{ display: "flex", gap: "10px" }}>
        <input
          type="text"
          placeholder="Kitap Adı"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ flex: 1, padding: "8px" }}
        />
        <input
          type="text"
          placeholder="Yazar"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          style={{ flex: 1, padding: "8px" }}
        />
      </div>

      {/* 2. satır: Toplam Sayfa | Okunan Sayfa */}
      <div style={{ display: "flex", gap: "10px" }}>
        <input
          type="number"
          placeholder="Toplam Sayfa"
          value={totalPages}
          onChange={(e) => setTotalPages(e.target.value)}
          style={{ flex: 1, padding: "8px" }}
        />
        <input
          type="number"
          placeholder="Okunan Sayfa"
          value={readPages}
          onChange={(e) => setReadPages(e.target.value)}
          style={{ flex: 1, padding: "8px" }}
        />
      </div>

      {/* 3. satır: Durum | Ekle/Güncelle */}
      <div style={{ display: "flex", gap: "10px", width: "50%" }}>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={{ flex: 1, padding: "8px" }}
        >
          <option>Okunacak</option>
          <option>Okunuyor</option>
          <option>Okundu</option>
        </select>
        <button
          type="submit"
          style={{
            flex: 1,
            padding: "8px",
            fontWeight: "bold",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          {editId ? "Güncelle" : "Ekle"}
        </button>
      </div>
    </form>
  );
}

export default BookForm;
