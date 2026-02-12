import { useEffect, useState } from "react";
import { auth } from "./firebase";
import { onAuthStateChanged, setPersistence, browserSessionPersistence } from "firebase/auth";

import Home from "./Pages/Home";
import Auth from "./Pages/Auth";

function App() {
  const [user, setUser] = useState(undefined); // undefined = henüz load edilmedi

  useEffect(() => {
    let unsubscribe;

    const setupAuth = async () => {
      try {
        // Oturum sadece sekme açıkken geçerli olsun
        await setPersistence(auth, browserSessionPersistence);

        // Kullanıcı değişikliklerini dinle
        unsubscribe = onAuthStateChanged(auth, (currentUser) => {
          setUser(currentUser); // currentUser null olabilir
        });
      } catch (error) {
        console.error("Auth setup hatası:", error);
        setUser(null);
      }
    };

    setupAuth();

    // Cleanup fonksiyonu synchronous olmalı
    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  // Henüz auth yüklenmediyse
  if (user === undefined) {
    return (
      <div style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "18px"
      }}>
        Yükleniyor...
      </div>
    );
  }

  // Kullanıcı varsa Home, yoksa Auth
  return user ? <Home user={user} /> : <Auth />;
}

export default App;
