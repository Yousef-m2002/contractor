  // Toggle Password Visibility
        const togglePassword = document.getElementById('togglePassword');
        const passwordInput = document.getElementById('password');

        togglePassword.addEventListener('click', function() {
            const type = passwordInput.type === 'password' ? 'text' : 'password';
            passwordInput.type = type;
          this.innerHTML = type === 'password' 
    ? '<i class="bi bi-eye"></i>' 
    : '<i class="bi bi-eye-slash"></i>';

        });

        // Form Validation
        const form = document.getElementById('loginForm');
        const usernameInput = document.getElementById('username');
        const usernameWrapper = document.getElementById('usernameWrapper');
        const usernameError = document.getElementById('usernameError');
        const passwordWrapper = document.getElementById('passwordWrapper');
        const passwordError = document.getElementById('passwordError');

        // Email validation regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Real-time validation
        usernameInput.addEventListener('input', function() {
            validateUsername();
        });

        passwordInput.addEventListener('input', function() {
            validatePassword();
        });

        function validateUsername() {
            const value = usernameInput.value.trim();
            
            if (value === '') {
                showError(usernameWrapper, usernameError, 'Username is required');
                return false;
            } else if (value.length < 3) {
                showError(usernameWrapper, usernameError, 'Username must be at least 3 characters');
                return false;
            } else {
                clearError(usernameWrapper, usernameError);
                return true;
            }
        }

        function validatePassword() {
            const value = passwordInput.value;
            
            if (value === '') {
                showError(passwordWrapper, passwordError, 'Password is required');
                return false;
            } else if (value.length < 6) {
                showError(passwordWrapper, passwordError, 'Password must be at least 6 characters');
                return false;
            } else {
                clearError(passwordWrapper, passwordError);
                return true;
            }
        }

        function showError(wrapper, errorElement, message) {
            wrapper.classList.add('error');
            errorElement.textContent = message;
            errorElement.classList.add('show');
        }

        function clearError(wrapper, errorElement) {
            wrapper.classList.remove('error');
            errorElement.textContent = '';
            errorElement.classList.remove('show');
        }

        // Form submission
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const isUsernameValid = validateUsername();
            const isPasswordValid = validatePassword();

            if (isUsernameValid && isPasswordValid) {
                // Success - you can add your login logic here
                alert('Login successful! 🎉\n\nUsername: ' + usernameInput.value);
                
                // Optional: Reset form
                // form.reset();
            } else {
                // Show errors if not already shown
                if (!isUsernameValid) validateUsername();
                if (!isPasswordValid) validatePassword();
            }
        });

        // Clear errors on focus
        usernameInput.addEventListener('focus', function() {
            if (usernameInput.value.trim() !== '') {
                clearError(usernameWrapper, usernameError);
            }
        });

        passwordInput.addEventListener('focus', function() {
            if (passwordInput.value !== '') {
                clearError(passwordWrapper, passwordError);
            }
        });