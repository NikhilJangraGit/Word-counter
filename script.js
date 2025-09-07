const textarea = document.getElementById("text");
const charCount = document.querySelector(".character");
const wordCount = document.querySelector(".word");
const clearBtn = document.querySelector("button");

function updateCounts() {
    const text = textarea.value;
    charCount.textContent = `Characters: ${text.length}`;
    let wordsArray = text.trim().split(" ");
    let filteredWords = [];

    for (let word of wordsArray) {
        if (word !== "") {
            filteredWords.push(word);
        }
    }

    wordCount.textContent = `Words: ${filteredWords.length}`;
}
textarea.addEventListener("input", updateCounts);
clearBtn.addEventListener("click", () => {
    textarea.value = "";
    updateCounts();
});

updateCounts();
