const commentForm = document.getElementById('comment-form');
const postButton = commentForm.querySelector('button[type="submit"]');

commentForm.addEventListener('submit', function (event) {
  if (postButton.disabled) {
    event.preventDefault();
    return;
  }

  postButton.disabled = true;
  postButton.textContent = 'Posting…';
});

window.addEventListener('pageshow', function () {
  postButton.disabled = false;
  postButton.textContent = 'Post comment';
});