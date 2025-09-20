const formE1 = document.querySelector('.form')
const inputE1 = document.querySelector('.input')
const ulE1 = document.querySelector('.list')

let list = JSON.parse(localStorage.getItem('list'));
if(list){
    list.forEach((task)=> {
        toDolist(task)
    })
}

formE1.addEventListener('submit', (event) => {
    event.preventDefault();
    toDolist()
})

function toDolist(task){
    let newTask = inputE1.value;
    if(task){
        newTask = task.name
    }

    const liEl = document.createElement('li')
    if(task && task.checked){
        liEl.classList.add('checked')
    }

    liEl.innerText= newTask
    ulE1.appendChild(liEl)
    inputE1.value = '';

    const checkBtnE1 = document.createElement('div')
    checkBtnE1.innerHTML = `<i class="fas fa-check-square"></i>`
    liEl.appendChild(checkBtnE1)

    const trashBtnE1 = document.createElement('div')
    trashBtnE1.innerHTML = `<i class="fas fa-trash"></i>`
    liEl.appendChild(trashBtnE1)

    checkBtnE1.addEventListener('click', () => {
        liEl.classList.toggle('checked')
        updateLocalStorage()
    })

    trashBtnE1.addEventListener('click', () => {
        liEl.remove()
        updateLocalStorage()
    })
    updateLocalStorage()
}

function updateLocalStorage(){
    const liEls = document.querySelectorAll('li')
    list= []
    liEls.forEach((liEl) => {
        list.push({
            name: liEl.innerText,
            checked: liEl.classList.contains('checked')
        })
    })
    localStorage.setItem('list', JSON.stringify(list))
}