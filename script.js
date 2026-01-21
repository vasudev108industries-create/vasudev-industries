// Form Handling and WhatsApp Redirection
document.getElementById('pickupForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Get input values
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const weight = document.getElementById('weight').value || "Not specified";
    const address = document.getElementById('address').value;

    // Create WhatsApp Message Template
    const businessNumber = "917047100343";
    
    const message = `*नया पिकअप ऑर्डर - Vasudev Industries*%0A%0A` +
                    `*नाम:* ${name}%0A` +
                    `*मोबाइल:* ${phone}%0A` +
                    `*वजन:* ${weight} Kg%0A` +
                    `*पता:* ${address}%0A%0A` +
                    `कृपया पिकअप के लिए संपर्क करें।`;

    // Construct the WhatsApp URL
    const whatsappUrl = `https://wa.me/${businessNumber}?text=${message}`;

    // Redirect to WhatsApp
    window.open(whatsappUrl, '_blank');
});