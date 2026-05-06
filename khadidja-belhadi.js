// ==========================================
// 1. DARK MODE TOGGLE
// ==========================================

// Wait for the HTML to fully load before looking for the button
document.addEventListener('DOMContentLoaded', function() {
    const themeButton = document.querySelector('.theme');

    // Add a click event to toggle the 'dark' class on the body
    themeButton.addEventListener('click', function() {
        document.body.classList.toggle('dark');
    });
});

// ==========================================
// 2. DYNAMIC PRICE CALCULATOR
// ==========================================

const costPerPerson = 75;

function calculate() {
    const selectBox = document.querySelector('.pill2');
    const totalPriceDisplay = document.querySelector('.TotalPrice');
    
    const familyMembers = parseInt(selectBox.value);

    if (isNaN(familyMembers)) {
        totalPriceDisplay.innerHTML = "💰 Total Price : ";
    } else {
        const totalCost = familyMembers * costPerPerson;
        totalPriceDisplay.innerHTML = `💰 Total Price : ${totalCost} DA`;
    }
}