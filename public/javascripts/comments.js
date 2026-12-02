const commentForm = document.getElementById('comment-form');
const nameInput = document.getElementById('name');
const commentInput = document.getElementById('comment');
const postButton = commentForm.querySelector('button[type="submit"]');

// Clear the popup message when the visitor edits the field.
function clearFieldError(event) {
  event.target.setCustomValidity('');
}

nameInput.addEventListener('input', clearFieldError);
commentInput.addEventListener('input', clearFieldError);

commentForm.addEventListener('submit', function (event) {
  if (postButton.disabled) {
    event.preventDefault();
    return;
  }

  // Catch entries that look filled in but contain only spaces.
  if (!nameInput.value.trim()) {
    nameInput.setCustomValidity('Please enter your name.');
  }

  if (!commentInput.value.trim()) {
    commentInput.setCustomValidity('Please enter a comment.');
  }

  if (!commentForm.reportValidity()) {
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