// DOM Selectors
const emojis = document.querySelectorAll('.emoji');
const result = document.getElementById('result');

// Callback function for handling click events
function handleEmojiClick(event) {
  // Remove active class from all emojis
  emojis.forEach(emoji => emoji.classList.remove('active'));

  // Add active class to clicked emoji
  event.target.classList.add('active');

  // Display corresponding message
  const selectedEmoji = event.target.textContent;
  let message = '';

  switch (selectedEmoji) {
    case '😀':
      message = 'You are  happy!';
      break;
    case '😢':
      message = 'why are you  sad today?';
      break;
    case '😡':
      message = 'Someone made you angry!';
      break;
    case '😍':
      message = 'Love is in the air!';
      break;
    case '😴':
      message = 'Sleepy better take a nap!';
      break;
  }

  // Update the result text
  result.textContent = message;
}

// Add event listener (DOM Event) to each emoji
emojis.forEach(emoji => {
  emoji.addEventListener('click', handleEmojiClick);
});
