// Simulate payment option selection
document.querySelectorAll('.payment-option').forEach(option => {
    option.addEventListener('click', function() {
        document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('selected'));
        this.classList.add('selected');
    });
});

// Simulate payment button click
document.querySelector('.pay-button').addEventListener('click', function() {
    const selectedStatus = document.querySelector('input[name="status"]:checked').value;
    
    let message = "";
    switch(selectedStatus) {
        case 'success':
            message = "Payment successful! Thank you.";
            break;
        case 'auth':
            message = "Bank authentication required. Please check your email or SMS.";
            break;
        case 'declined':
            message = "Payment declined. Please try another method.";
            break;
    }
    
    alert(message);
});