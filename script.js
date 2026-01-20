function toggleMode(){
    document.body.classList.toggle('dark');
    document.querySelector(".toggle").classList.toggle('active');

    const text = document.getElementById('modeText');
    text.innerText = document.body.classList.contains('dark') ? 'Dark Mode' : 'Light Mode'
}