document.addEventListener('DOMContentLoaded', () => {
    let form = document.querySelector("#todo-form");

    form.addEventListener('submit', (e) {
        console.log(e);
    })

    console.log(form);
})
