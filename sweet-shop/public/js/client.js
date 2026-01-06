// This code checks if the newsletter form is on the page,
// and then sets up simple email validation and AJAX submission.

document.addEventListener("DOMContentLoaded", function() {
  // Waits until all the HTML on the page is loaded

  // Finds a form with the ID "newsletter" if it exists 
  var newsForm = document.getElementById("newsletter");

  // If found then the code for it is ran
  if (newsForm) {

    // When the user tries to submit the form, this function instead
    newsForm.onsubmit = async function(e) {
      e.preventDefault(); // Stop the form from reloading the page

      // Get the email that the user typed into the newsletter input box
      var email = document.getElementById('newsletter-email').value;

      // Checks if the email looks like an email
      // (This means it has stuff before and after the "@" and a dot)
      var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      // If the email does NOT match the pattern the below is ran
      if (!regex.test(email)) {
        alert('Please enter a valid email address!');
        // Show a popup to tell the user the email isn't valid
        return false; // Won't allow user to continue
      }

      // If we get here, the email looks good!
      // Sent to the server (to /api/newsletter)
      // This is called "AJAX": it happens in the background
      await fetch('/api/newsletter', {
        method: 'POST', // We want to send data
        headers: { 'Content-Type': 'application/json' }, // We tell the server it's JSON file
        body: JSON.stringify({ email: email }) // Turns email into JSON
      });

      alert('Subscribed!'); // Says thanks to the user for subscribing

      return true; 
    }
  }
});
