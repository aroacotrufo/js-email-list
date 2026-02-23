const url = 'https://flynn.boolean.careers/exercises/api/random/mail';
const emailListEl = document.getElementById('email-list');
const reloadBtn = document.getElementById('reload');

function loadEmails() {
  
  emailListEl.innerHTML = '';



for (let i = 0; i < 10; i++) {
  
  fetch(url)
    .then(function (res) {
     
      return res.json();
    })
    .then(function (data) {
      
      const li = document.createElement('li');  
      li.textContent = data.response;           
      emailListEl.appendChild(li);              
    });
}
}
loadEmails();

reloadBtn.addEventListener('click', loadEmails);