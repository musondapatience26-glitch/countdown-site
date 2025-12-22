// Set graduation date to September 18, 2026 at 9:00 AM
const graduationDate = new Date(2026, 8, 18, 9, 0, 0);

// Update the URL input field with current website URL
document.addEventListener('DOMContentLoaded', function() {
    const urlInput = document.getElementById('website-url');
    if (urlInput) {
        urlInput.value = window.location.href;
    }
});

// Main countdown function
function updateCountdown() {
    const now = new Date();
    const timeRemaining = graduationDate - now;

    // If graduation date has passed
    if (timeRemaining < 0) {
        document.querySelector(".countdown-section").innerHTML = 
            '<div class="graduation-day" style="font-size: 3.5rem; padding: 40px; color: #FFD700; font-weight: 800;">🎓 CONGRATULATIONS GRADUATE! 🎉<br><span style="font-size: 1.8rem; display: block; margin-top: 20px;">Today is the big day!</span></div>';
        return;
    }

    // Calculate time units
    const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);

    // Update each element with 2-digit formatting
    document.getElementById("days").textContent = String(days).padStart(2, '0');
    document.getElementById("hours").textContent = String(hours).padStart(2, '0');
    document.getElementById("minutes").textContent = String(minutes).padStart(2, '0');
    document.getElementById("seconds").textContent = String(seconds).padStart(2, '0');
}

// Update immediately and set interval
updateCountdown();
setInterval(updateCountdown, 1000);

// SHARING FUNCTIONS
const shareMessage = "🎓 Check out Mwansa's Graduation Countdown to ZCAS University on September 18, 2026!";

// Main share function
function shareWebsite() {
    const currentUrl = window.location.href;
    
    // Check if Web Share API is available (mobile devices)
    if (navigator.share) {
        navigator.share({
            title: "Mwansa's Graduation Countdown",
            text: shareMessage,
            url: currentUrl
        })
        .then(() => console.log('Successfully shared'))
        .catch((error) => {
            console.log('Error sharing:', error);
            copyToClipboard(currentUrl);
        });
    } else {
        // Fallback for desktop browsers
        copyToClipboard(currentUrl);
    }
}

// Copy URL to clipboard
function copyWebsiteUrl() {
    const urlInput = document.getElementById('website-url');
    const currentUrl = urlInput ? urlInput.value : window.location.href;
    copyToClipboard(currentUrl);
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text)
        .then(() => {
            // Show success message
            const messageElement = document.getElementById('copy-message');
            if (messageElement) {
                messageElement.textContent = '✓ Link copied to clipboard!';
                messageElement.style.color = '#4CAF50';
                
                // Clear message after 3 seconds
                setTimeout(() => {
                    messageElement.textContent = '';
                }, 3000);
            } else {
                alert('✓ Link copied to clipboard!\n\nYou can now paste it anywhere.');
            }
        })
        .catch(err => {
            console.error('Failed to copy: ', err);
            
            // Fallback method for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            
            alert('Link copied! You can now paste it anywhere.');
        });
}

// Social media sharing functions
function shareOnWhatsApp() {
    const currentUrl = encodeURIComponent(window.location.href);
    const message = encodeURIComponent(shareMessage + " ");
    window.open(`https://wa.me/?text=${message}${currentUrl}`, '_blank');
}

function shareOnFacebook() {
    const currentUrl = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`, '_blank');
}

function shareOnTwitter() {
    const currentUrl = encodeURIComponent(window.location.href);
    const message = encodeURIComponent(shareMessage);
    window.open(`https://twitter.com/intent/tweet?text=${message}&url=${currentUrl}`, '_blank');
}

function shareByEmail() {
    const currentUrl = window.location.href;
    const subject = encodeURIComponent("Mwansa's Graduation Countdown");
    const body = encodeURIComponent(`${shareMessage}\n\n${currentUrl}`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
}

// Button functionality
document.querySelector('.calendar-btn').addEventListener('click', function() {
    alert('Adding graduation event to your calendar:\nSeptember 18, 2026 at 9:00 AM\nZCAS University');
});

document.querySelector('.reminder-btn').addEventListener('click', function() {
    alert('Reminder set for Mwansa\'s graduation at ZCAS University on September 18, 2026 at 9:00 AM!');
});

// Check if it's graduation day for special effects
function checkForGraduationDay() {
    const now = new Date();
    const graduationDay = new Date(2026, 8, 18);
    const isGraduationDay = now.toDateString() === graduationDay.toDateString();
    
    if (isGraduationDay) {
        console.log("It's graduation day! 🎉");
        // You could add confetti or other effects here
    }
}

// Check every hour if it's graduation day
setInterval(checkForGraduationDay, 3600000);
checkForGraduationDay();