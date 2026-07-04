// Change Primary Color

document.getElementById("primaryColor").addEventListener("input", function () {
  document.documentElement.style.setProperty("--primary-color", this.value);
});

// Upload Profile Picture

document
  .getElementById("profilePic")
  .addEventListener("change", function (event) {
    const file = event.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onload = function (e) {
        document.getElementById("profileImage").src = e.target.result;
      };

      reader.readAsDataURL(file);
    }
  });

// Print Resume

function printResume() {
  window.print();
}
