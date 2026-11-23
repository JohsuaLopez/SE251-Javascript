// JavaScript Document
let phonePattern = /^\d{10}$/;
let namePattern = /^[a-zA-Z-]+$/;
let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate() {

    
    let valid = true;

    let fnInput = document.querySelector("#first-name");
    let fnLabel = document.querySelector("#fn-label");
    let fnError = document.querySelector("#fn-error");

    let lnInput = document.querySelector("#last-name");
    let lnLabel = document.querySelector("#ln-label");
    let lnError = document.querySelector("#ln-error");

    let emailInput = document.querySelector("#email");
    let emailLabel = document.querySelector("#email-label");
    let emailError = document.querySelector("#email-error");

    let eCInput = document.querySelector("#email-confirm");
    let eCLabel = document.querySelector("#ec-label");
    let eCError = document.querySelector("#ec-error");

    let pnInput = document.querySelector("#phone-number");
    let pnLabel = document.querySelector("#pn-label");
    let pnError = document.querySelector("#pn-error");

    
    // validate first name
    if (fnInput.value === "") {
        fnError.innerHTML = "* Enter your first name";
        fnLabel.className = "error";
    
        valid = false;
    } else if (!namePattern.test(fnInput.value)) {
        fnError.innerHTML = "* Please enter a valid first name";
        fnLabel.className = "error";
        
        valid = false;
    } else {
        fnError.innerHTML = "";
        fnLabel.className = "";
    }

    //validate last name

    if (lnInput.value === "") {
        lnError.innerHTML = "* Enter your last name";
        lnLabel.className = "error";
        valid = false;
    } else if (!namePattern.test(lnInput.value)) {
        lnError.innerHTML = "* Please enter a valid last name";
        lnLabel.className = "error";
        
        valid = false;
    } else {
        lnError.innerHTML = "";
        lnLabel.className = "";
    }

    //validate email

    if (emailInput.value === "") {
        emailError.innerHTML = "* Please Enter an email.";
        emailLabel.className = "error";
        
        valid = false;
    } else if (!emailPattern.test(emailInput.value)) {
        emailError.innerHTML = "* please enter a valid email address";
        emailLabel.className = "error";
        valid = false;
    } else {
        emailError.innerHTML = "";
        emailLabel.className = "";
    }
    // validates phone number
    if (pnInput.value === "") {
        pnError.innerHTML = "* Enter your phone number";
        pnLabel.className = "error";
        valid = false;
    } else if (!phonePattern.test(pnInput.value)) {
        pnError.innerHTML = "* Please enter a valid phone number";
        pnLabel.className = "error";
        
        valid = false;
    } else {
        pnError.innerHTML = "";
        pnLabel.className = "";
    }
    // validates the confirm email
    if (eCInput.value === ""){
        eCError.innerHTML = "*Enter your email again";
        eCLabel.className = "error";
        valid = false;
    }
    
    else if (eCInput.value !== emailInput.value) {
        eCError.innerHTML = "* Please make sure the emails are the same";
        eCLabel.className = "error";
    }
    else {
        eCError.innerHTML = "";
        eCLabel.className = ""; 
    }
    // if evgerything is valid disappears the form and creates a person object
    if (valid) {
        document.querySelector("#form").style.display = "none";
        let person = {
            fname: fnInput.value,
            lname: lnInput.value,
            email: emailInput.value,
            phone: pnInput.value
        };
        document.querySelector("#confirmation").style.display = "block";
        
        let phone_number = person.phone;

        let dashedPhone = phone_number.substring(0,3) + "-" + phone_number.substring(3,6)+ "-" + phone_number.substring(6);
        document.querySelector("#info").innerHTML = document.querySelector("#info").innerHTML = person.fname + " " + person.lname + "<br>" + person.email + "<br>" + dashedPhone;
    }
}
