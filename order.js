
function sendWhatsAppOrder(){
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const food = document.getElementById("food").value;
  const qty = document.getElementById("qty").value;
  const notes = document.getElementById("notes").value;

  const message =
    `🍔 *New Order – Shakilah Fast Food* %0A%0A` +
    `👤 Name: ${name}%0A` +
    `📞 Phone: ${phone}%0A` +
    `🍽️ Food: ${food}%0A` +
    `🔢 Quantity: ${qty}%0A` +
    `📝 Notes: ${notes}`;

  const whatsappNumber = "255754657240"; // <-- PUT YOUR NUMBER HERE

  window.open(
    `https://wa.me/${whatsappNumber}?text=${message}`,
    "_blank"
  );
}

