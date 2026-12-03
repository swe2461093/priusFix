// Баруун доод буланд богино мэдэгдэл харуулна (жишээ нь "Сагсанд нэмэгдлээ").
export function showToast(message, type = "success") {
  let box = document.getElementById("toastBox");
  if (!box) {
    box = document.createElement("div");
    box.id = "toastBox";
    box.className = "app-toast-box";
    document.body.appendChild(box);
  }
  const el = document.createElement("div");
  el.className = `notification is-${type} app-toast`;
  el.innerHTML = message;
  box.appendChild(el);
  setTimeout(() => el.classList.add("is-hiding"), 2200);
  setTimeout(() => el.remove(), 2600);
}
