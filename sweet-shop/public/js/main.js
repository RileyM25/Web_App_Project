// main.js
// This file controls how the Sweet Shop website behaves within the browser.
// It changes content on the page, checks forms, and helps users interact with the site.

// ------ Show the Current Year in the Footer ------
if (document.getElementById('footer-year')) {
  // 'footer-year' puts the current year  
  document.getElementById('footer-year').textContent =
    "© " + new Date().getFullYear() + " Sweet Shop. All Rights Reserved.";
}

// ------ Homepage Carousel Images - Use Product Images Automatically ------
if (
  document.location.pathname.endsWith("/") || 
  document.location.pathname.endsWith("/index.html")
) {
  // On the homepage.

  const carouselInner = document.getElementById('carousel-inner');
  // Find the carousel slider area

  if (carouselInner) {
    // This fetches all products from the server, then puts every product image in the carousel
    fetch('/api/products')
      .then(res => res.json())
      .then(products => {
        // Creates a list of image paths from the products available
        const productImages = products.map(prod => `images/${prod.image}`);
        // Randomly selects images each time you visit homepage
        const showImages = productImages.sort(() => 0.5 - Math.random());
        // Build the carousel slides using the product images
        carouselInner.innerHTML = showImages.map((img, idx) =>
          `<div  class="carousel-item${idx === 0 ? " active" : ""}">
            <img src="${img}" class="d-block w-100" alt="Sweets${idx + 1}">
          </div>`
        ).join('\n');
      });
  }
}

// ------ Login Page: Form Submission ------
if (document.location.pathname.endsWith("login.html")) {
  document.getElementById('login-form').onsubmit = async function (e) {
    e.preventDefault(); // Stop the page from reloading!

    // Grabs what the user typed for their email and password
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    // Sends the user info to the server and asks if it's valid
    const res = await fetch('/api/login', {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, password: password })
    });

    const data = await res.json();
    // The server replies back with "success" or an error

    if (data.success) {
      // If the login works, the user will be moved to the shop page
      window.location = "/shop.html";
    } else {
      // If their info was wrong, shows the error message on screen
      document.getElementById('login-error').innerHTML =
        `<div   class='alert alert-danger'>${data.error}</div>`;
    }
  };
}

// ------ Shop Page: Show Products and Handle Orders ------
if (document.location.pathname.endsWith("shop.html")) {
  // Load all products to show on the shop page
  fetch('/api/products')
    .then(res => res.json())
    .then(products => {
      const area = document.getElementById('shop-products');
      area.innerHTML = ''; // Clears the area first
      products.forEach(prod => {
        // For each product, make a little card
        area.innerHTML += `
          <div   class="col-md-4 mb-4">
            <div   class="card shadow-lg h-100">
              <img src="images/${prod.image}" class="card-img-top" alt="${prod.name}">
              <div   class="card-body">
                <h5   class="card-title">${prod.name}</h5>
                <p   class="card-text">Price: €${prod.price.toFixed(2)}</p>
                <input   type="number" min="0" value="0"
                  class="form-control mb-2"
                  placeholder="Qty" name="qty"
                  data-id="${prod.id}"
                  data-name="${prod.name}"
                  data-price="${prod.price}">
              </div>
            </div>
          </div>
        `;
      });
    });

  // When the user hits the "purchase" button the following happens.
  document.getElementById('shop-form').onsubmit = async function (e) {
    e.preventDefault(); // Won't reload the page!

    const cart = [];
    // Goes through all the quantity input boxes
    document.querySelectorAll('input[name="qty"]').forEach(input => {
      const qty = parseInt(input.value, 10); // How many items did the user select.
      if (qty > 0) {
        // If they picked at least 1 item, it gets added to their shopping cart
        cart.push({
          id: input.dataset.id,
          name: input.dataset.name,
          price: parseFloat(input.dataset.price),
          qty: qty
        });
      }
    });

    // If nothing was picked, warning shown and stop running!
    if (cart.length === 0) {
      document.getElementById('shop-error').innerHTML =
        "<div   class='alert alert-danger'>Please select at least one item!</div>";
      return;
    }

    // Send the cart to the server 
    const res = await fetch('/api/order', {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: cart })
    });

    if (res.status === 401) {
      // Error, not logged in! User must go to login.
      window.location = "/login.html";
      return;
    }

    const data = await res.json();
    // Server checks if the order worked or not.
    if (data.success) {
      // If it worked, redirected to the order summary page
      window.location = "/order.html";
    } else {
      // If not, show an error
      document.getElementById('shop-error').innerHTML =
        "<div   class='alert alert-danger'>Order failed. Please try again.</div>";
    }
  };
}

// ------ Order Page: Show My Order and Handling Logout ------
if (document.location.pathname.endsWith("order.html")) {
  fetch('/api/order')
    .then(async res => {
      if (res.status === 401) window.location = "/login.html"; // Not logged in, so user must log in!
      else return res.json(); // Otherwise, continues to get the order info
    })
    .then(data => {
      if (!data) return; // No data available, so stop!

      const orderDiv = document.getElementById('order-summary');

      if (data.items.length === 0) {
        // If there wasn't any items ordered return the following
        orderDiv.innerHTML = `<p>No items selected. <a href="/shop.html">Return to shop</a>.</p>`;
      } else {
        // Otherwise, show a table of the products that were bought
        orderDiv.innerHTML = `
          <table   class="table">
            <thead>
              <tr>
                <th>Sweet</th>
                <th>Unit Price</th>
                <th>Quantity</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              ${data.items.map(item => `
                <tr>
                  <td>${item.name}</td>
                  <td>€ ${item.price.toFixed(2)}</td>
                  <td>${item.qty}</td>
                  <td>€ ${(item.price * item.qty).toFixed(2)}</td>
                </tr>
              `).join('')}
              <tr>
                <th   colspan="3" class="text-end">Total:</th>
                <th>€ ${data.total.toFixed(2)}</th>
              </tr>
            </tbody>
          </table>
          <a href="/shop.html" class="btn btn-secondary">Shop More</a>
          <button   class="btn btn-danger" id="logout-btn">Logout</button>
        `;

        // If user clicks logout, this tells the server to log out, then return to home page
        document.getElementById('logout-btn').onclick = async function() {
          await fetch('/api/logout', { method: "POST" });
          window.location = "/";
        };
      }
    });
}