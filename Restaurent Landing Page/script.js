document.addEventListener("DOMContentLoaded", () => {
    // --- Menu Filtering Logic ---
    window.filterMenu = function(category) {
        const menuItems = document.querySelectorAll('.menu-item');
        menuItems.forEach(item => {
            if (category === 'all' || item.classList.contains(category)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    }

    // Initialize menu to show all items on page load
    filterMenu('all');

    // --- Smooth Scrolling for Navigation Links ---
    document.querySelectorAll('nav ul li a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - document.querySelector('nav').offsetHeight,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Reservation Form Submission Handling with Dynamic Configuration Notification ---
    const reservationForm = document.getElementById('reservation-form');
    // The 'confirmation-message' div is still in HTML, but we'll prioritize the toast.
    const inPlaceConfirmationMessage = document.getElementById('confirmation-message');

    // Create a new element for the "toast" style configuration notification
    const toastNotification = document.createElement('div');
    toastNotification.id = 'toast-notification';
    toastNotification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: #28a745; /* A success green for configuration */
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.3s ease-in-out, visibility 0.3s ease-in-out;
        font-family: sans-serif;
        display: flex; /* Use flexbox for icon and text alignment */
        align-items: center;
        gap: 10px; /* Space between icon and text */
    `;
    document.body.appendChild(toastNotification); // Add it to the body

    if (reservationForm) { // Only proceed if the form exists
        // Ensure the in-place message is hidden initially (it should be via inline style in HTML too)
        if (inPlaceConfirmationMessage) {
            inPlaceConfirmationMessage.style.display = 'none';
        }

        reservationForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent the default form submission (page reload)

            const formData = new FormData(reservationForm);
            const reservationDetails = {};
            for (let [key, value] of formData.entries()) {
                reservationDetails[key] = value;
            }

            console.log("Reservation details submitted:", reservationDetails);

            // Construct a more detailed "configuration" message
            const notificationMessage = `
                <i class="fas fa-check-circle" style="font-size: 20px;"></i>
                <span>Reservation Confirmed for ${reservationDetails.name}!</span>
                <br>
                <span>Table for ${reservationDetails.guests} guests on ${reservationDetails.date} at ${reservationDetails.time}.</span>
            `;

            // Show the "toast" configuration notification
            showToast(notificationMessage);

            // Clear the form
            reservationForm.reset();

            // Optionally, if you still want the in-place message to appear briefly,
            // you can uncomment this, but it might be redundant with the toast.
            /*
            if (inPlaceConfirmationMessage) {
                inPlaceConfirmationMessage.style.display = 'block';
                setTimeout(() => {
                    inPlaceConfirmationMessage.style.display = 'none';
                }, 5000); // Hide after 5 seconds
            }
            */
        });
    }

    // Function to show the toast notification
    function showToast(messageHtml) {
        toastNotification.innerHTML = messageHtml; // Use innerHTML for rich content (icon, br)
        toastNotification.style.opacity = '1';
        toastNotification.style.visibility = 'visible';

        // Hide the toast after 5 seconds
        setTimeout(() => {
            toastNotification.style.opacity = '0';
            toastNotification.style.visibility = 'hidden';
        }, 5000); // Toast disappears after 5 seconds
    }
});