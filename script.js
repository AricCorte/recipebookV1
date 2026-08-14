let registrations = [];


function resetForm() {
    alert("Form reset");
    document.getElementById("frm").reset();
}


function details() {
    document.getElementById("details").style.display = "block";
    document.getElementById("details-main").style.animationPlayState = "running";
}


function cancel() {
    document.getElementById("details").style.display = "none";
}


function getRegistrations(data) {
    return new Promise(function(resolve) {

        setTimeout(function() {
            resolve(data);
        }, 1000);

    });
}
function submitForm(event) {
    // event.preventDefault(); 
    let namePattern = /^[A-Za-z ]+$/;
    const name = document.getElementById("fname").value.trim();
    const password = document.getElementById("frm-input-password").value;

    // console.log("Name:", name);
    // Check name
    if (name === "") {
        alert("Please fill in all details");
        return;
    }

    if (!namePattern.test(name)) {
        alert("Only alphabets are allowed");
        return;
    }


    // Check password
    if (password === "") {
        alert("Please fill in all details");
        return;
    }

 // Display name on webpage
    // document.getElementById("username").textContent =
    //     "Welcome, " + name + "!";

    // Create object
    let registration = {
        name: name,
        password: password
    };

    
    
    // Add object to array
    registrations.push(registration);
    

    // Convert array to JSON
    let registrationJSON = JSON.stringify(registrations);

    console.log("JSON Data:", registrationJSON);

    
    
    // Simulate retrieving data
    getRegistrations(registrationJSON)
    .then(function(data) {
        
        // Convert JSON back into JavaScript
        let registeredUsers = JSON.parse(data);
        
        console.log("Registered Users:", registeredUsers);
        // document.getElementById("username").innerHTML = "h1>Welcome, " + registeredUsers.name + "!</h1>";
        
        alert("Form has been submitted successfully");
        
    });
    

}





document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        document.getElementById("details").style.display = "none";
    }

});


document.addEventListener("click", function(event) {

    if (event.target.id === "details-main") {
        document.getElementById("details").style.display = "none";
    }

});