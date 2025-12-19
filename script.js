const statusHeading = document.getElementById('status-heading');
const toggleButton = document.getElementById('toggle-button');
let isOn = false;

function toggleStatus() {
    if (isOn) {
        statusHeading.textContent = 'OFF';
        statusHeading.classList.remove('on');
        statusHeading.classList.add('off');
        isOn = false;
    } else {
        statusHeading.textContent = 'ON';
        statusHeading.classList.remove('off');
        statusHeading.classList.add('on');
        isOn = true;
    }
}
toggleButton.addEventListener('click', toggleStatus);

statusHeading.classList.add('off');
