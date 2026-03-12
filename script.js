const form = document.getElementById("signupForm");

// Get inputs
const fullName = document.getElementById("fullName");
const nickname = document.getElementById("nickname");
const dob = document.getElementById("dob");
const address = document.getElementById("address");
const email = document.getElementById("email");

// Error messages
const fullNameError = document.getElementById("fullNameError");
const nicknameError = document.getElementById("nicknameError");
const dobError = document.getElementById("dobError");
const addressError = document.getElementById("addressError");
const emailError = document.getElementById("emailError");

// ID Card elements
const idNumber = document.getElementById("idNumber");
const idName = document.getElementById("idName");
const idNickname = document.getElementById("idNickname");
const idDob = document.getElementById("idDob");
const idAddress = document.getElementById("idAddress");
const idEmail = document.getElementById("idEmail");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let valid = true;

    // Reset errors
    document.querySelectorAll(".error").forEach(err => {
        err.style.display = "none";
        err.textContent = "";
    });

    // Full name
    if(fullName.value.trim() === ""){
        fullNameError.textContent = "Full name is required";
        fullNameError.style.display = "block";
        valid = false;
    }

    // Nickname
    if(nickname.value.trim() === ""){
        nicknameError.textContent = "Nickname is required";
        nicknameError.style.display = "block";
        valid = false;
    }

    // DOB
    if(dob.value === ""){
        dobError.textContent = "Date of birth is required";
        dobError.style.display = "block";
        valid = false;
    } else {
        const birthDate = new Date(dob.value);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        const dayDiff = today.getDate() - birthDate.getDate();
        if(age < 18 || (age === 18 && (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)))){
            dobError.textContent = "You must be at least 18 years old";
            dobError.style.display = "block";
            valid = false;
        }
    }

    // Address
    if(address.value.trim() === ""){
        addressError.textContent = "Address is required";
        addressError.style.display = "block";
        valid = false;
    }

   // Email
if(email.value.trim() === ""){
    emailError.textContent = "Email is required";
    emailError.style.display = "block";
    valid = false;
} else if(!email.value.includes("@")){
    emailError.textContent = "Email must contain '@'";
    emailError.style.display = "block";
    valid = false;
} else if(!email.value.toLowerCase().endsWith("@codechum.com")){
    emailError.textContent = "Email must end with '@codechum.com'";
    emailError.style.display = "block";
    valid = false;
}

    // If valid, update ID card
    if(valid){
        const randomID = Math.floor(1000 + Math.random() * 9000);

        idNumber.textContent = randomID;
        idName.textContent = fullName.value;
        idNickname.textContent = nickname.value;
        idDob.textContent = dob.value;
        idAddress.textContent = address.value;
        idEmail.textContent = email.value;
    }
});