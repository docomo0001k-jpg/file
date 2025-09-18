const toggleButton = document.getElementById('toggleView');
const iframe = document.querySelector('iframe');

let isGrid = true;

toggleButton.addEventListener('click', () => {
  const baseUrl = "https://drive.google.com/embeddedfolderview?id=1AbCDEFGHIJKLmnopqrstuVWXYZ";
  iframe.src = isGrid ? `${baseUrl}#list` : `${baseUrl}#grid`;
  isGrid = !isGrid;
});
