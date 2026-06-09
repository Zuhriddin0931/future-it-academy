document.addEventListener('DOMContentLoaded', () => {
    const reviewForm = document.getElementById('review-form');
    const reviewsContainer = document.getElementById('reviews-container');

    const reviews = [];

    reviewForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = document.getElementById('name').value;
        const reviewText = document.getElementById('review').value;

        const review = {
            name,
            reviewText
        };

        reviews.push(review);
        displayReviews();
        reviewForm.reset();
    });

    function displayReviews() {
        reviewsContainer.innerHTML = '';
        reviews.forEach((review, index) => {
            const reviewItem = document.createElement('div');
            reviewItem.classList.add('review-item');
            reviewItem.innerHTML = `<h4>${review.name}</h4><p>${review.reviewText}</p>`;
            reviewsContainer.appendChild(reviewItem);
        });
    }
});