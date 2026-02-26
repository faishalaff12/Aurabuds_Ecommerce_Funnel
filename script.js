const buyButtons = document.querySelectorAll('.buy-btn');

buyButtons.forEach(button => {
    button.addEventListener('click', () => {
        const originalText = button.innerHTML;
        button.innerHTML = '🔄 Adding to Cart...';
        button.disabled = true;

        setTimeout(() => {
            alert('🛍️ Item added to cart!\n\nIn a real project, this would redirect the user to Shopify Checkout, Stripe, or WooCommerce cart page.');
            
            button.innerHTML = originalText;
            button.disabled = false;
        }, 1000);
    });
});