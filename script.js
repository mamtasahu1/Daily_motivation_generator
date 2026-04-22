// --- Predefined Array of Motivational Quotes ---
const quotes = [
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
    { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
    { text: "Your time is limited, don't waste it living someone else's life.", author: "Steve Jobs" },
    { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
    { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
    { text: "I have not failed. I've just found 10,000 ways that won't work.", author: "Thomas A. Edison" },
    { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
    { text: "Everything you've ever wanted is on the other side of fear.", author: "George Addair" },
    { text: "Hardships often prepare ordinary people for an extraordinary destiny.", author: "C.S. Lewis" },
    { text: "Don't let yesterday take up too much of today.", author: "Will Rogers" },
    { text: "If you are working on something that you really care about, you don't have to be pushed. The vision pulls you.", author: "Steve Jobs" },
    { text: "People who are crazy enough to think they can change the world, are the ones who do.", author: "Rob Siltanen" },
    { text: "Failure will never overtake me if my determination to succeed is strong enough.", author: "Og Mandino" }
];

// --- DOM Element References ---
const quoteElement = document.getElementById('quote');
const authorElement = document.getElementById('author');
const newQuoteBtn = document.getElementById('newQuoteBtn');
const copyBtn = document.getElementById('copyBtn');
const shareBtn = document.getElementById('shareBtn');
const themeToggle = document.getElementById('themeToggle');
const quoteContainer = document.getElementById('quoteContainer');

// --- Core Application Logic ---

// Function to generate and display a random quote
function generateQuote() {
    // Remove animation class to allow restarting it
    quoteContainer.classList.remove('fade-in');
    
    // Trigger reflow (magic trick to restart CSS animation)
    void quoteContainer.offsetWidth; 

    // Pick a random index
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const randomQuote = quotes[randomIndex];

    // Update text content
    quoteElement.textContent = randomQuote.text;
    authorElement.textContent = `- ${randomQuote.author}`;

    // Add animation class back to trigger the fade effect
    quoteContainer.classList.add('fade-in');
}

// Function to copy the current quote to the user's clipboard
async function copyQuote() {
    const fullText = `"${quoteElement.textContent}" ${authorElement.textContent}`;
    
    try {
        // Modern Async Clipboard API
        await navigator.clipboard.writeText(fullText);
        
        // Show visual feedback on the button
        const originalHtml = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
        copyBtn.style.borderColor = "var(--primary-color)";
        copyBtn.style.color = "var(--primary-color)";
        
        // Revert back after 2 seconds
        setTimeout(() => {
            copyBtn.innerHTML = originalHtml;
            copyBtn.style.borderColor = "";
            copyBtn.style.color = "";
        }, 2000);
    } catch (err) {
        console.error('Failed to copy text: ', err);
        alert('Oops! Unable to copy the quote.');
    }
}

// Function to share the quote using the native sharing menu
async function shareQuote() {
    const fullText = `"${quoteElement.textContent}" ${authorElement.textContent}`;
    
    // Check if the Web Share API is supported by the browser
    if (navigator.share) {
        try {
            await navigator.share({
                title: 'Daily Motivation',
                text: fullText,
            });
        } catch (err) {
            console.log('User cancelled or error sharing:', err);
        }
    } else {
        // Fallback for browsers that don't support Web Share API
        alert("Sharing is not supported on this browser. Try copying the quote instead!");
    }
}

// Function to handle switching between Light and Dark mode
function toggleTheme() {
    const currentTheme = document.body.getAttribute('data-theme');
    const icon = themeToggle.querySelector('i');
    
    if (currentTheme === 'dark') {
        // Switch to Light Mode
        document.body.removeAttribute('data-theme');
        icon.className = 'fas fa-moon';
        localStorage.setItem('theme', 'light'); // Save preference
    } else {
        // Switch to Dark Mode
        document.body.setAttribute('data-theme', 'dark');
        icon.className = 'fas fa-sun';
        localStorage.setItem('theme', 'dark'); // Save preference
    }
}

// Function to load the user's theme preference when the page loads
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    
    // Apply dark mode if it was saved
    if (savedTheme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        themeToggle.querySelector('i').className = 'fas fa-sun';
    }
}

// --- Event Listeners ---
newQuoteBtn.addEventListener('click', generateQuote);
copyBtn.addEventListener('click', copyQuote);
shareBtn.addEventListener('click', shareQuote);
themeToggle.addEventListener('click', toggleTheme);

// --- Initialization on Page Load ---
loadTheme();      // Load saved theme preference
generateQuote();  // Display the first quote
