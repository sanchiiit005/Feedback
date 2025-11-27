        // Rating Selection
        const emojiBtns = document.querySelectorAll('.emoji-btn');
        const ratingInput = document.getElementById('rating');

        emojiBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove selected class from all
                emojiBtns.forEach(b => b.classList.remove('selected'));
                // Add to clicked
                btn.classList.add('selected');
                // Set hidden input value
                ratingInput.value = btn.dataset.rating;
            });
        });

        // Form Submission
        const form = document.getElementById('feedbackForm');
        const submitBtn = form.querySelector('button[type="submit"]');
        const loading = document.getElementById('loading');
        const successMessage = document.getElementById('successMessage');
        const userNameSpan = document.getElementById('userName');
        const container = document.querySelector('.container');

        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Validation (basic)
            if (!ratingInput.value) {
                alert('Please select a rating!');
                return;
            }

            // Show loading
            submitBtn.disabled = true;
            loading.style.display = 'block';
            submitBtn.innerHTML = ''; // Clear text, show only spinner

            // Simulate API delay (for loading effect)
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Get form data
            const formData = new FormData(form);
            const feedback = {
                name: formData.get('name'),
                email: formData.get('email'),
                rating: formData.get('rating'),
                comments: formData.get('comments'),
                timestamp: new Date().toISOString()
            };

            // Store in localStorage (prototype simulation of database/file)
            let feedbacks = JSON.parse(localStorage.getItem('feedbacks') || '[]');
            feedbacks.push(feedback);
            localStorage.setItem('feedbacks', JSON.stringify(feedbacks));

            // Hide form and show success
            form.classList.add('form-hidden');
            userNameSpan.textContent = feedback.name;
            successMessage.style.display = 'block';

            // Reset button
            submitBtn.disabled = false;
            loading.style.display = 'none';
            submitBtn.innerHTML = 'Submit Feedback';

            // Optional: Scroll to success message
            successMessage.scrollIntoView({ behavior: 'smooth' });
        });

        // Optional: View stored feedbacks (for prototype testing)
        console.log('Stored feedbacks will be in localStorage under "feedbacks" key.');