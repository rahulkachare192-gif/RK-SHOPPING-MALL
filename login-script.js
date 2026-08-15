document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const user = document.getElementById('username').value.trim();
    const pass = document.getElementById('password').value.trim();
    
    if(user !== "" && pass !== "") {
        // लॉगिन यशस्वी झाल्यावर थेट डॅशबोर्डला जाण्यासाठी
        window.location.href = "dashboard.html"; 
    } else {
        alert("कृपया युजरनेम आणि पासवर्ड दोन्ही भरा!");
    }
});