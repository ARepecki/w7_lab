// Wait until the DOM is fully loaded
document.addEventListener("DOMContentLoaded", function () {
  const form=document.getElementById("template1")
  const message=document.getElementById("formMessage");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get values
    const name=document.getElementById("name").value.trim();
    const age=document.getElementById("age").value.trim();
    const email=document.getElementById("email").value.trim();
    const contactMethod=document.querySelector('input[name="contactMethod"]:checked');

    let valid=true;
    let errors=[];

    // Name validation
    if (name==="") {
      valid=false;
      errors.push("Name is required");
    }

    // Age validation
    if (age==="") {
      valid=false;
      errors.push("Age is required.");
    } else if (isNaN(age)) {
      valid=false;
      errors.push("Age must be a number.");
    }

    // Email validation
    const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email==="") {
      valid=false;
      errors.push("Email is required.");
    } else if(!emailPattern.test(email)) {
      valid=false;
      errors.push("Email format is invalid.");
    }

    // Radio button validation
    if (!contactMethod) {
      valid=false;
      errors.push("Please select a contact method");
    }

    //Display result
    if(valid) {
      message.style.color="green";
      message.textContent="Form submitted successfully!";
      form.reset();
    } else {
      message.style.color="red";
      message.innerHTML=errors.join("<br>");
    }

  // Navigation link setup
  const navLinks = document.querySelectorAll("nav ul li a");

  navLinks.forEach((link, index) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      alert(`You clicked: ${link.textContent}`);
    });
  });

  // Sidebar content toggle (optional enhancement)
  const sidebar = document.querySelector("aside");
  const toggleBtn = document.createElement("button");
  toggleBtn.textContent = "Toggle Sidebar";
  toggleBtn.style.margin = "10px";
  sidebar.parentNode.insertBefore(toggleBtn, sidebar);

  toggleBtn.addEventListener("click", function () {
    sidebar.style.display =
      sidebar.style.display === "none" ? "block" : "none";
  });

  // Article content interaction
  const article = document.querySelector("article");
  article.addEventListener("mouseenter", function () {
    article.style.backgroundColor = "#f0f8ff";
  });

  article.addEventListener("mouseleave", function () {
    article.style.backgroundColor = "transparent";
  });

  // Footer date injection (just for fun)
  const footer = document.querySelector("footer");
  const dateSpan = document.createElement("span");
  dateSpan.textContent = ` | Last updated: ${new Date().toLocaleDateString()}`;
  footer.appendChild(dateSpan);
});