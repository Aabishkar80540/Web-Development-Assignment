// Wait for the DOM to be fully loaded before running scripts
document.addEventListener("DOMContentLoaded", () => {

    const registerForm = document.getElementById('register-form');
    const loginForm = document.getElementById('login-form');
    
    // =======================================================
    // 2. FORM VALIDATION (Login & Register)
    // =======================================================

    // --- Register Form Validation ---
    if (registerForm) {
        registerForm.addEventListener('submit', (event) => {
            // Stop form from submitting
            event.preventDefault(); 
            
            // Get form elements
            const username = document.getElementById('username');
            const email = document.getElementById('email');
            const password = document.getElementById('password');
            const confirmPassword = document.getElementById('confirm-password');
            
            let isValid = true;

            // Reset errors
            clearErrors();

            // Validate Username
            if (username.value.trim() === '') {
                showError(username, 'Username is required.');
                isValid = false;
            }

            // Validate Email
            if (email.value.trim() === '') {
                showError(email, 'Email is required.');
                isValid = false;
            } else if (!isValidEmail(email.value.trim())) {
                showError(email, 'Email is not valid.');
                isValid = false;
            }

            // Validate Password
            if (password.value.trim() === '') {
                showError(password, 'Password is required.');
                isValid = false;
            } else if (password.value.length < 8) {
                showError(password, 'Password must be at least 8 characters.');
                isValid = false;
            }

            // Validate Confirm Password
            if (confirmPassword.value.trim() === '') {
                showError(confirmPassword, 'Please confirm your password.');
                isValid = false;
            } else if (password.value !== confirmPassword.value) {
                showError(confirmPassword, 'Passwords do not match.');
                isValid = false;
            }

            // If all checks pass
            if (isValid) {
                alert('Registration successful!');
                // In a real app, you'd send data to a server here.
                // For this project, we'll just redirect to the login page.
                window.location.href = 'login.html';
            }
        });
    }

    // --- Login Form Validation ---
    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault();
            
            const email = document.getElementById('email');
            const password = document.getElementById('password');
            let isValid = true;
            
            clearErrors();
            
            // Validate Email
            if (email.value.trim() === '') {
                showError(email, 'Email is required.');
                isValid = false;
            }
            
            // Validate Password
            if (password.value.trim() === '') {
                showError(password, 'Password is required.');
                isValid = false;
            }
            
            if (isValid) {
                alert('Login successful!');
                // In a real app, you'd check credentials with a server.
                // For this project, we'll just redirect to the dashboard.
                window.location.href = 'dashboard.html';
            }
        });
    }

    // --- Validation Helper Functions ---
    function showError(inputElement, message) {
        // Add error class to input
        inputElement.classList.add('error');
        
        // Find the error-message span
        const errorSpan = inputElement.nextElementSibling;
        if (errorSpan && errorSpan.classList.contains('error-message')) {
            errorSpan.innerText = message;
            errorSpan.style.display = 'block';
        }
    }

    function clearErrors() {
        const errorInputs = document.querySelectorAll('.form-group input.error');
        errorInputs.forEach((input) => input.classList.remove('error'));
        
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach((span) => span.style.display = 'none');
    }

    function isValidEmail(email) {
        // Simple regex for email validation
        const re = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        return re.test(String(email).toLowerCase());
    }

    // =======================================================
    // 3. DASHBOARD DYNAMIC CONTENT (Mock Data)
    // =======================================================
    
    const orderList = document.getElementById('order-list');
    const wishlist = document.getElementById('wishlist');

    // --- Load Mock Orders ---
    if (orderList) {
        const mockOrders = [
            { id: 'ORD-123', item: 'Premium Laptop', status: 'Shipped' },
            { id: 'ORD-124', item: 'Wireless Headphones', status: 'Processing' },
            { id: 'ORD-125', item: 'Coffee Maker', status: 'Delivered' }
        ];

        if (mockOrders.length === 0) {
            orderList.innerHTML = '<li class="data-list-item"><p>You have no orders.</p></li>';
        } else {
            mockOrders.forEach(order => {
                const li = document.createElement('li');
                li.className = 'data-list-item';
                li.innerHTML = `
                    <div>
                        <h4>${order.item}</h4>
                        <p>Order ID: ${order.id}</p>
                    </div>
                    <strong>${order.status}</strong>
                `;
                orderList.appendChild(li);
            });
        }
    }

    // --- Load Mock Wishlist ---
    if (wishlist) {
        const mockWishlist = [
            { id: 'W-001', item: 'Smart Watch' },
            { id: 'W-002', item: 'Bluetooth Speaker' }
        ];
        
        if (mockWishlist.length === 0) {
            wishlist.innerHTML = '<li class="data-list-item"><p>Your wishlist is empty.</p></li>';
        } else {
            mockWishlist.forEach(item => {
                const li = document.createElement('li');
                li.className = 'data-list-item';
                li.innerHTML = `
                    <div>
                        <h4>${item.item}</h4>
                        <p>Item ID: ${item.id}</p>
                    </div>
                    <button style="padding: 5px 10px;">Remove</button>
                `;
                wishlist.appendChild(li);
            });
        }
    }
});