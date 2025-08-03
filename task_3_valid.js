document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("donationForm");
  const name = document.getElementById("name");
  const phone = document.getElementById("phone");
  const password = document.getElementById("password");
  const email = document.getElementById("email");
  const amount = document.getElementById("amount");
  const terms = document.getElementById("terms");

  const addValidation = (input, isValid) => {
    input.classList.remove("valid", "invalid");
    input.classList.add(isValid ? "valid" : "invalid");
  };

  const validateName = () => {
    const valid = name.value.trim().length >= 3;
    addValidation(name, valid);
    return valid;
  };

  const validatePhone = () => {
    const valid = /^\d{11}$/.test(phone.value);
    addValidation(phone, valid);
    return valid;
  };

  const validatePassword = () => {
    const valid = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/.test(password.value);
    addValidation(password, valid);
    return valid;
  };

  const validateEmail = () => {
    const valid = email.value.includes("@");
    addValidation(email, valid);
    return valid;
  };

  const validateAmount = () => {
    const valid = parseFloat(amount.value) > 0;
    addValidation(amount, valid);
    return valid;
  };

  const validateTerms = () => terms.checked;

  // Real-time validation
  name.addEventListener("input", validateName);
  phone.addEventListener("input", validatePhone);
  password.addEventListener("input", validatePassword);
  email.addEventListener("input", validateEmail);
  amount.addEventListener("input", validateAmount);

  [name, phone, password, email, amount].forEach(field => {
    field.addEventListener("focus", () => {
      field.classList.add("focused");
    });
    field.addEventListener("blur", () => {
      field.classList.remove("focused");
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const validForm =
      validateName() &&
      validatePhone() &&
      validatePassword() &&
      validateEmail() &&
      validateAmount() &&
      validateTerms();

    if (!validForm) {
      alert("Please fix all errors and accept terms before submitting.");
    } else {
      alert("Form submitted successfully!");
      form.reset();
      document
        .querySelectorAll("input")
        .forEach((input) => input.classList.remove("valid", "invalid"));
    }
  });
});
