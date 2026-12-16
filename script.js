function updateFontColor() {
    const form = document.querySelector("form");
    const coloredCheckbox = document.getElementById("world-championship");

    if (coloredCheckbox.checked) {
        form.style.color = "aquamarine";
    } else {
        form.style.color = "";
    }
}
document.getElementById("world-championship").addEventListener("change", updateFontColor);