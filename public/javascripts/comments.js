const commentForm = document.getElementById('comment-form');
const nameInput = document.getElementById('name');
const commentInput = document.getElementById('comment');
const postButton = commentForm.querySelector('button[type="submit"]');
const postStatus = document.getElementById('post-status');
const nameCounter = document.getElementById('name-count');
const commentCounter = document.getElementById('comment-count');

function updateCharacterCount(field, counter) {
  counter.textContent = `${field.value.length} / ${field.maxLength} characters`;
}

function updateCounters() {
  updateCharacterCount(nameInput, nameCounter);
  updateCharacterCount(commentInput, commentCounter);
}

function enablePostButton() {
  postButton.disabled = false;
  postButton.textContent = 'Post comment';
}

function clearFieldError(event) {
  event.target.setCustomValidity('');
}

nameInput.addEventListener('input', clearFieldError);
commentInput.addEventListener('input', clearFieldError);
commentForm.addEventListener('input', updateCounters);

commentForm.addEventListener('submit', async function (event) {
  event.preventDefault();

  if (postButton.disabled) {
    return;
  }

  if (!nameInput.value.trim()) {
    nameInput.setCustomValidity('Please enter your name.');
  }

  if (!commentInput.value.trim()) {
    commentInput.setCustomValidity('Please enter a comment.');
  }

  if (!commentForm.reportValidity()) {
    return;
  }

  postStatus.textContent = '';
  postButton.disabled = true;
  postButton.textContent = 'Posting…';

  try {
    const response = await fetch(commentForm.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new URLSearchParams(new FormData(commentForm)),
      signal: AbortSignal.timeout(15000)
    });

    if (response.status === 201) {
      window.location.assign('/comments');
      return;
    }

    if (response.status === 400) {
      postStatus.textContent =
        'Please enter a name of up to 60 characters and a comment of up to 500 characters.';
    } else {
      postStatus.textContent =
        'We couldn’t save your comment. Please try again in a moment.';
    }
  } catch (error) {
    postStatus.textContent =
      'We couldn’t confirm your comment was posted. Please check your connection.';
  }

  enablePostButton();
});

window.addEventListener('pageshow', function () {
  enablePostButton();
  updateCounters();
});