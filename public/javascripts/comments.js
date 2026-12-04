const $ = id => document.getElementById(id);
let currentPage = 1, lastPage = 1;

// time is in seconds, set by the database
function timeAgo(time) {
  const minutes = Math.floor((Date.now() / 1000 - time) / 60);
  if (minutes < 1) return 'just now';
  let n = minutes, unit = 'minute';
  if (minutes >= 60) { n = Math.floor(minutes / 60); unit = 'hour'; }
  if (minutes >= 1440) { n = Math.floor(minutes / 1440); unit = 'day'; }
  return `${n} ${unit}${n === 1 ? '' : 's'} ago`;
}

async function loadComments(page) {
  $('newer').disabled = $('older').disabled = true;
  $('list-message').className = '';
  $('list-message').textContent = 'Loading comments...';
  try {
    const response = await fetch('/api/comments?page=' + page);
    if (!response.ok) throw new Error('Could not load comments');
    const { comments, page: shown, totalPages } = await response.json();
    currentPage = shown;
    lastPage = totalPages;
    $('list').replaceChildren();
    for (const c of comments) {
      const item = document.createElement('article');
      item.className = 'comment';
      item.innerHTML = '<p></p><span></span>, <time></time>';
      // textContent shows typed HTML as plain text, so scripts can't run
      item.querySelector('p').textContent = c.message;
      item.querySelector('span').textContent = c.name;
      item.querySelector('time').textContent = timeAgo(c.created);
      item.querySelector('time').dateTime = new Date(c.created * 1000).toISOString();
      $('list').append(item);
    }
    $('list-message').textContent = comments.length ? '' : 'No comments yet. Be the first!';
    $('page-text').textContent = `Page ${shown} of ${totalPages}`;
  } catch {
    $('list-message').className = 'alert';
    $('list-message').innerHTML = `<p>We can't load comments right now. Please try again in a minute.</p><button class="button">Try again</button>`;
    $('list-message').querySelector('button').onclick = () => loadComments(page);
  }
  // Turn the buttons back on whether loading worked or not
  $('newer').disabled = currentPage === 1;
  $('older').disabled = currentPage === lastPage;
}

function showError(field, text) {
  $(field + '-error').textContent = text || '';
  $(field).setAttribute('aria-invalid', Boolean(text));
}

$('comment-form').addEventListener('submit', async e => {
  e.preventDefault();
  if ($('submit').disabled) return; // ignores a rapid second click
  $('submit').disabled = true;
  $('submit').textContent = 'Posting...';
  $('status').className = '';
  $('status').textContent = '';
  showError('name', '');
  showError('message', '');
  try {
    const response = await fetch('/api/comments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: $('name').value, message: $('message').value })
    });
    const { errors } = await response.json();
    if (!response.ok && !errors) throw new Error('Could not post comment');
    if (errors) {
      showError('name', errors.name);
      showError('message', errors.message);
      $(errors.name ? 'name' : 'message').focus();
    } else {
      $('name').value = $('message').value = '';
      $('count').textContent = '0 of 500 characters';
      $('status').textContent = 'Thanks! Your comment is posted.';
      loadComments(1);
    }
  } catch {
    $('status').className = 'alert';
    $('status').textContent = "Your comment wasn't posted because our server isn't responding. Your words are still here. Please try again in a minute.";
  }
  $('submit').disabled = false;
  $('submit').textContent = 'Post comment';
});

$('message').addEventListener('input', () => $('count').textContent = `${$('message').value.length} of 500 characters`);
$('newer').addEventListener('click', () => loadComments(currentPage - 1));
$('older').addEventListener('click', () => loadComments(currentPage + 1));

loadComments(1);
