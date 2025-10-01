const postsDiv = document.getElementById('posts');
const chatDiv = document.getElementById('chatMessages');
const socket = io('192.168.100.120.');

// Upload image/video
async function uploadFile() {
  const fileInput = document.getElementById('fileInput').files[0];
  const caption = document.getElementById('caption').value;
  const formData = new FormData();
  formData.append('file', fileInput);

  const res = await fetch('192.168.100.120.', {
    method: 'POST',
    body: formData
  });
  const data = await res.json();
  postsDiv.innerHTML += `<div>
    <p>${caption}</p>
    ${data.type.startsWith('video') ? `<video controls src="${data.url}"></video>` : `<img src="${data.url}">`}
  </div>`;
}

// Chat functions
function sendMessage() {
  const msg = document.getElementById('chatInput').value;
  socket.emit('sendMessage', msg);
  document.getElementById('chatInput').value = '';
}

socket.on('receiveMessage', msg => {
  chatDiv.innerHTML += `<p>${msg}</p>`;
});


