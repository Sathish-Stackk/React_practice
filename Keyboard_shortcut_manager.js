
import { useEffect, useState } from "react";

function ShortcutManager() {
  const [message, setMessage] = useState("Press a shortcut");

  useEffect(() => {
    const handleKey = (e) => {
      if (e.ctrlKey && e.key.toLowerCase() === "s") {
        e.preventDefault();
        setMessage("Save shortcut activated!");
      }

      if (e.altKey && e.key.toLowerCase() === "h") {
        setMessage("Home shortcut activated!");
      }

      if (e.key === "Escape") {
        setMessage("Escape key pressed!");
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <div>
      <h2>Keyboard Shortcut Manager</h2>
      <h3>{message}</h3>

      <p>Ctrl + S : Save</p>
      <p>Alt + H : Home</p>
      <p>Escape : Reset message</p>
    </div>
  );
}

export default ShortcutManager;
