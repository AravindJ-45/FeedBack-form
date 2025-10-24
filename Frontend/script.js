document.getElementById("feedbackForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const rating = document.getElementById("rating").value;
  const comments = document.getElementById("comments").value.trim();

  if (!name || !email || !rating || !comments) {
    alert("⚠️ Please fill out all fields before submitting!");
    return;
  }
const feedback = {
    name: name,
    email: email,
    rating: rating,
    comments: comments
  };

  // Send POST request to backend
  fetch("http://localhost:8081/api/feedback", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(feedback)
  })
  .then(response => {
    if (!response.ok) {
      throw new Error("Server response wasn't OK");
    }
    return response.json();
  })
  .then(data => {
    alert("✅ Feedback submitted successfully!");
    document.getElementById("feedbackForm").reset(); // Clear form
  })
  .catch(error => {
    console.error("❌ Error:", error);
    alert("⚠️ Something went wrong. Please try again later.");
  });
});
  

