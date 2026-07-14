const mainForm = document.querySelector(".main-search-form");
const searchInput = document.querySelector("#findJobInput");

mainForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const inputValue = searchInput.value.toString().toLowerCase().trim();
  console.log(inputValue);
  if (inputValue) {
    window.location.href = `./src/searchResultsPage/searchResults.html?search=${encodeURIComponent(inputValue)}`;
  }
});
