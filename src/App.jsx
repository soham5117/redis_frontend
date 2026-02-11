import { useState, useEffect } from "react";
import Header    from "./components/layout/Header";
import Footer    from "./components/layout/Footer";
import Dashboard from "./pages/Dashboard";
import { getMeApi } from "./api/api";

const App = () => {
  const [isLoggedIn, setIsLoggedIn]     = useState(false);
  const [sessionEmail, setSessionEmail] = useState(null);

  // Try to restore session on first load (cookie might still be valid)
  useEffect(() => {
    getMeApi()
      .then(data => {
        setIsLoggedIn(true);
        setSessionEmail(data.email);
      })
      .catch(() => {
        // no active session — that's fine
      });
  }, []);

  const handleLoginSuccess = async () => {
    try {
      const me = await getMeApi();
      setIsLoggedIn(true);
      setSessionEmail(me.email);
    } catch {
      setIsLoggedIn(true);
    }
  };

  const handleLogoutSuccess = () => {
    setIsLoggedIn(false);
    setSessionEmail(null);
  };

  return (
    <div className="app">
      {/* Background decorations */}
      <div className="app-bg-grid" />
      <div className="app-blob app-blob--1" />
      <div className="app-blob app-blob--2" />
      <div className="app-blob app-blob--3" />

      <Header isLoggedIn={isLoggedIn} email={sessionEmail} />

      <Dashboard
        isLoggedIn={isLoggedIn}
        sessionEmail={sessionEmail}
        onLoginSuccess={handleLoginSuccess}
        onLogoutSuccess={handleLogoutSuccess}
      />

      <Footer />
    </div>
  );
};

export default App;
