function toggleDarkMode() {
      document.body.classList.toggle("dark-mode");
    }
    function validateForm() {
      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const message = document.getElementById("message").value;

      if (!name || !email || !message) {
        alert("Please fill out all fields!");
        return false;
      }
      alert("Message sent successfully!");
      return true;
    }