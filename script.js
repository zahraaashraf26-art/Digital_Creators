function openImg() {
  document.getElementById("imgBox").style.display = "flex";
}

function closeImg() {
  document.getElementById("imgBox").style.display = "none";
}

function checkClick(e) {
  if (e.target.id === "imgBox") {
    closeImg();
  }
}
window.onload = function () {
  const btn = document.getElementById("toggleBtn");
  const msg = document.getElementById("teamMessage");
  const oldText = msg.innerText;
  const newText = "هدفنا في فريق Digital Creators اننا نصمم مواقع واضحة وسريعة ومريحة للعين ";
  let shown = false;

  btn.onclick = function () {
    if (!shown) {
      msg.innerText = newText;
      btn.innerText = "رجع النص";
      shown = true;
    } else {
      msg.innerText = oldText;
      btn.innerText = "اضغط هنا عشان تشوف رسالة الفريق";
      shown = false;
    }
  };
};