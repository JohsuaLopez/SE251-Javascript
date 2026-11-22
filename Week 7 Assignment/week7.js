// JavaScript Document
let phonePattern = /^\d{10}$/;


function validate() {

    console.log("clicked");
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

    let eCnInput = document.querySelector("#email-confirm");
    let eClabel = document.querySelector("#ec-label");
    let eCError = document.querySelector("#ec-error");

    let pnInput = document.querySelector("#phone-number");
    let pnLabel = document.querySelector("#pn-label");
    let pnError = document.querySelector("#pn-error");

    
}