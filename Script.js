const quotes=[
    "The best way to predict the future is to create it.",
    "Currently unemployed, but my dreams are working overtime.",
    "My bank balance is silent, but my confidence is playing DJ.",
    "HR keeps rejecting me. Even rejection has become my full-time job.",
    "No job, no salary, no tension… okay, a little tension. A LOT actually!",
    "I'm not jobless. I'm just a CEO waiting for my company to find me.",
    "Life said, 'Get a job.' I said, 'First, show me where!'",
    "My qualifications are ready, my patience is expired, and HR is still missing.",
    "I'll keep applying until I get hired, or my skeleton starts attending interviews."

];

document.getElementById("new-quote-local").addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote-local").innerText = quotes[randomIndex];
});

// --- API Fetch version ---
document.getElementById("new-quote-api").addEventListener("click", getQuote);

async function getQuote() {
  try {
    const response = await fetch("https://api.api-ninjas.com/v1/quotes", {
      headers: {
        'X-Api-Key': 'WCLPRfFD20HDzwD8XL5qgA==NGxwo9MpkWnAADpS'
      }
    });
    const data = await response.json();
    document.getElementById("quote-api").innerText = data[0].quote;
  } catch (error) {
    document.getElementById("quote-api").innerText = "Oops! Could not fetch a quote.";
  }
}
