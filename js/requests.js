const API =
  'https://script.google.com/macros/s/AKfycbwNMCVShoJcYUH36yjeCTfnqJqpp1ZSFUs2nPS0Me_msbwKLRKO5X_p7AIY-SedgQo/exec';
const PAGE = 'tutoriales';

function loadComments() {
  const oldScript = document.getElementById('comments-loader');

  if (oldScript) {
    oldScript.remove();
  }

  const script = document.createElement('script');

  script.id = 'comments-loader';

  script.src = API + '?page=' + PAGE + '&callback=showComments';

  document.body.appendChild(script);
}

function escapeHTML(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function showComments(comments) {
  const box = document.getElementById('comments-list');

  if (!comments.length) {
    box.innerHTML = `
      <p class="empty-comments">
      No requests yet ♡
      </p>
    `;

    return;
  }

  box.innerHTML = '';

  [...comments].reverse().forEach((comment) => {
    box.innerHTML += `

    <div class="comment-card">

      <div class="comment-name">

        ${escapeHTML(comment.name)}

      </div>

      <div class="comment-date">

        ${new Date(comment.date).toLocaleDateString()}

      </div>

      <p>

        ${escapeHTML(comment.message)}

      </p>

    </div>

    `;
  });
}

async function sendComment() {
  const name = document.getElementById('comment-name').value.trim();

  const message = document.getElementById('comment-message').value.trim();

  if (!name || !message) {
    alert(
      window.nanniLang
        ? window.nanniLang.t(
            'Please write your name and message ♡',
            'Por favor escribe tu nombre y tu mensaje ♡',
          )
        : 'Please write your name and message ♡',
    );

    return;
  }

  fetch(API, {
    method: 'POST',

    mode: 'no-cors',

    body: new URLSearchParams({
      page: PAGE,

      name: name,

      website: '',

      message: message,
    }),
  });

  document.getElementById('comment-name').value = '';

  document.getElementById('comment-message').value = '';

  setTimeout(() => {
    loadComments();
  }, 1500);
}

loadComments();
