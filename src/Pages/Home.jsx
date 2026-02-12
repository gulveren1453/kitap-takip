import { useState, useEffect } from "react";
import { signOut } from "firebase/auth";
import { auth, db } from "../firebase";
import { collection, addDoc, deleteDoc, updateDoc, doc, query, where, onSnapshot } from "firebase/firestore";
import BookForm from "../Components/BookForm";
import BookList from "../Components/BookList";

function Home({ user }) {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);

  // 🔥 Kullanıcının kitaplarını gerçek zamanlı çek
  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, "books"), where("userId", "==", user.uid));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const userBooks = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setBooks(userBooks);
    });

    return () => unsubscribe();
  }, [user]);

  const calculateStatus = (readPages, totalPages) => {
    const read = Number(readPages);
    const total = Number(totalPages);

    if (total === 0) return "Okunacak";
    if (read >= total) return "Okundu";
    if (read > 0 && read < total) return "Okunuyor";
    return "Okunacak";
  };

  // ✅ Kitap ekleme (Firestore)
  const addBook = async (book) => {
    try {
      const newStatus = calculateStatus(book.readPages, book.totalPages);

      await addDoc(collection(db, "books"), {
        ...book,
        status: newStatus,
        userId: user.uid,
        createdAt: new Date(),
      });
    } catch (error) {
      console.error("Kitap ekleme hatası:", error);
    }
  };

  const updateBook = async (updatedBook) => {
    try {
      const newStatus = calculateStatus(updatedBook.readPages, updatedBook.totalPages);

      await updateDoc(doc(db, "books", updatedBook.id), {
        ...updatedBook,
        status: newStatus,
      });

      setSelectedBook(null);
    } catch (error) {
      console.error("Kitap güncelleme hatası:", error);
    }
  };

  const deleteBook = async (id) => {
    try {
      await deleteDoc(doc(db, "books", id));
    } catch (error) {
      console.error("Kitap silme hatası:", error);
    }
  };

  const editBook = (book) => setSelectedBook(book);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Çıkış hatası:", error);
    }
  };

  // 🔹 Güncel tasarım: container ortalı, aralıklı ve göze hoş
  return (
    <div
      className="container"
      style={{
        position: "relative",
        maxWidth: "600px",
        margin: "40px auto",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "20px", // aralarındaki boşluk
        background: "#f9f9f9",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
    >
      {/* Logout Butonu */}
      <button
        onClick={handleLogout}
        style={{
          position: "absolute",
          top: 20,
          right: 20,
          padding: "8px 14px",
          border: "none",
          borderRadius: "8px",
          background: "#ff4d4f",
          color: "white",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Çıkış Yap
      </button>

      <h1 style={{ textAlign: "center" }}>📚 Kitap Okuma Takip</h1>
      <p style={{ textAlign: "center", color: "#666" }}>Hoşgeldin, {user?.email}</p>

      {/* BookForm */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px", // form elemanları arasındaki boşluk
        }}
      >
        <BookForm
          addBook={addBook}
          updateBook={updateBook}
          selectedBook={selectedBook}
        />
      </div>

      {/* BookList */}
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <BookList
          books={books}
          deleteBook={deleteBook}
          editBook={editBook}
        />
      </div>
    </div>
  );
}

export default Home;
