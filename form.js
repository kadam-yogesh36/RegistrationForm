function submitForm() {
    let isValid = true;

    if (!validateFullName()) isValid = false;
    if (!validateEmail()) isValid = false;
    if (!validateMobile()) isValid = false;
    if (!validatePassword()) isValid = false;
    if (!validateDOB()) isValid = false;
    if (!validateGender()) isValid = false;
    if (!validateCourse()) isValid = false;
    if (!validateAddress()) isValid = false;

    if (isValid) {
        alert("Registration Successful!");
        window.location.href = "login.html"; // ✅ redirect to login page
    }

    return false; // stop default submit (reload)
}



function validateFullName() {
   const fullname = document.getElementById("fullName").value.trim();
   if (fullname.length == 0) {
      document.getElementById("nameerror").innerHTML = "Please Enter Username";
      return false; // ✅ return false if invalid
   } else {
      document.getElementById("nameerror").innerHTML = "";
      return true;  // ✅ return true if valid
   }
}



function validatePassword() {
   pass = document.getElementById("password").value.trim();
   if (pass.length < 8) {
      document.getElementById("passerror").innerHTML = "Please Enter At least 8 characters"
      return false;

   }
   else if (!upperCaseExist(pass)) {
      document.getElementById("passerror").innerHTML = "Please Enter At least 1 Uppercase character"
      return false;

   } else if (!specialChar(pass)) {
      document.getElementById("passerror").innerHTML = "Please Enter At least 1 Special character"
      return false;
   }
   else {
      document.getElementById("passerror").innerHTML = ""
      return true;
   }
}

function upperCaseExist(password) {
   for (i = 0; i < password.length; i++) {
      if (password.charAt(i) >= 'A' && password.charAt(i) <= 'Z') {
         return true;
      }

   }
   return false;
}

function specialChar(password) {
   const specialChar = /[!@#$%^&*(),.?":{}|<>]/;
   if (specialChar.test(password)) {
      return true;
   }
   return false;

}


function validateEmail() {
   const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

   email = document.getElementById("email").value.trim();

   if (email.length == 0) {
      document.getElementById("emailerror").innerHTML = "Email is Required!.."
      return false;
   }
   else if (!emailPattern.test(email)) {
      document.getElementById("emailerror").innerHTML = "Please Enter valid Email.."
      return false;

   }
   else {
      document.getElementById("emailerror").innerHTML = ""
      return true;
   }
}

function validateMobile() {
   const mobilePattern = /^[6-9]\d{9}$/;
   mobno = document.getElementById("mobile").value.trim();

   if (mobno.length == 0) {
      document.getElementById("mobileerror").innerHTML = "Mobile Number is Required!.."
      return false;
   }
   else if (!mobilePattern.test(mobno)) {
      document.getElementById("mobileerror").innerText = "Enter a valid 10-digit mobile number!";
      return false;

   }

   else {
      document.getElementById("mobileerror").innerHTML = ""
      return true;
   }
}



function validateDOB() {
   const dob = document.getElementById("dob").value;
   const doberror = document.getElementById("doberror");

   if (dob === "") {
      doberror.innerText = "Date of Birth is required!";
      return false;
   }

   const dobDate = new Date(dob);
   const today = new Date();

   // Future date check
   if (dobDate > today) {
      doberror.innerText = "Date of Birth cannot be in the future!";
      return false;
   }

   // Age calculation
   let age = today.getFullYear() - dobDate.getFullYear();
   const monthDiff = today.getMonth() - dobDate.getMonth();

   if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dobDate.getDate())) {
      age--;
   }

   // Age check
   if (age < 18) {
      doberror.innerText = "You must be at least 18 years old!";
      return false;
   }

   doberror.innerText = "";
   return true;
}

function validateGender() {
   const male = document.getElementById("male").checked;
   const female = document.getElementById("female").checked;

   if (!male && !female) {
      document.getElementById("gendererror").innerText =
         "Please select at least one gender!";
      return false;
   } else {
      document.getElementById("gendererror").innerText = "";
      return true;
   }
}

function validateCourse() {
   const course = document.getElementById("course").value;

   if (course === "") {
      document.getElementById("courseerror").innerText =
         "Please select at least one course!";
      return false;
   } else {
      document.getElementById("courseerror").innerText = "";
      return true;
   }
}

function validateAddress() {
   const address = document.getElementById("address").value.trim();

   if (address === "") {
      document.getElementById("addresserror").innerText =
         "Address is required!";
      return false;
   } else {
      document.getElementById("addresserror").innerText = "";
      return true;
   }
}
