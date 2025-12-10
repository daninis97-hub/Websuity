


function sendMail() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();
    const provider = document.getElementById("provider").value;

    const subject = encodeURIComponent("Messaggio dal sito");
    const body = encodeURIComponent(
      `Nome: ${name}\nEmail: ${email}\nTelefono: ${phone}\n\nMessaggio:\n${message}`
    );

    const to = "websuity@gmail.com";
    let url = "";

    switch (provider) {
      case "gmail":
        url = `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`;
        break;

      case "outlook":
        url = `https://outlook.live.com/mail/0/deeplink/compose?to=${to}&subject=${subject}&body=${body}`;
        break;

      case "yahoo":
        url = `https://compose.mail.yahoo.com/?to=${to}&subject=${subject}&body=${body}`;
        break;

      default:
        url = `mailto:${to}?subject=${subject}&body=${body}`;
        break;
    }

    window.open(url, "_blank");
  }