const button = document.getElementById("ping-button");
const result = document.getElementById("ping-result");

if (button && result) {
  button.addEventListener("click", () => {
    result.textContent = "JavaScriptの読み込みに成功しました。";
  });
}
