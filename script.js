// 1. Grab the button from the HTML
const logButton = document.getElementById('myButton');

// 2. Set the "Wire" (Event Listener)
logButton.addEventListener('click', function() {
    
    // 3. FETCH: Save the current text from the input box
    const inputField = document.getElementById('bugInput');
    const savedText = inputField.value;

    // 4. VALIDATE (Optional but good QA!): Don't save empty bugs
    if (savedText === "") {
        alert("Please type something first!");
        return;
    }

    // 5. DISPLAY: Create the element and add it to the page
    const newListBox = document.createElement('li');
    newListBox.textContent = savedText;
    
    document.getElementById('bugList').appendChild(newListBox);

    // 6. RESET: Empty the input for the next use
    inputField.value = "";
});