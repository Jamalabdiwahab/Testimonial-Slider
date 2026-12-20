const testimonials = [
    {
        message: 'This is the best product I have ever used!',
        author: 'John Doe'
    },
    {
        message: 'Amazing experience. I highly recommend it!',
        author: 'Sarah Smith'
    },
    {
        message: 'Excellent service and great quality!',
        author: 'Michael Brown'
    }
];


document.addEventListener('DOMContentLoaded', () => {

    const testimonialContainer = document.querySelector('.testimonial');

    let currentIndex = 0;

    function displayTestimonial() {

        testimonialContainer.classList.add('fade-out');

        setTimeout(() => {

            const testimonial = testimonials[currentIndex];

            testimonialContainer.innerHTML = `
                <p>"${testimonial.message}"</p>
                <cite>- ${testimonial.author}</cite>
            `;

            testimonialContainer.classList.remove('fade-out');

            currentIndex++;

            if (currentIndex >= testimonials.length) {
                currentIndex = 0;
            }

        }, 600);
    }

    displayTestimonial();

    setInterval(displayTestimonial, 3000);

});