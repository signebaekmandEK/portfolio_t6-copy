const openWebBtn = document.querySelector("#openDialog1");
const openUxuiBtn = document.querySelector("#openDialog2");

const closeWebBtn = document.querySelector("#closeDialog1");
const closeUxuiBtn = document.querySelector("#closeDialog2");

/* Åbn */
openWebBtn.addEventListener("click", openWebModal);
openUxuiBtn.addEventListener("click", openUxuiModal);

/* Luk */
closeWebBtn.addEventListener("click", closeWebModal);
closeUxuiBtn.addEventListener("click", closeUxuiModal);

/******** webDialog********/
function openWebModal() {
  document.querySelector("#webDialog").showModal();
}
function closeWebModal() {
  document.querySelector("#webDialog").close();
}

/******* uxuiDialog */
function openUxuiModal() {
  document.querySelector("#uxuiDialog").showModal();
}

function closeUxuiModal() {
  document.querySelector("#uxuiDialog").close();
}

/*****  
document.querySelector(".container-1").onclick = () => {
  window.location.href = "index.html";
};
***/
