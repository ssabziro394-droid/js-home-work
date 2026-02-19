let api = "https://6993274e8f29113acd4028d6.mockapi.io/api/add"
let box = document.querySelector(".box")
let knop = document.querySelector(".knop")
let dialog = document.querySelector(".dialog")
let addForm = document.querySelector(".addForm")
let closes = document.querySelector(".closes")
let clock = document.querySelector(".clock")
let idx = null


knop.onclick = () => {
    dialog.show()
}


closes.onclick = () => {
    dialog.close()
}




async function GetUser() {
    try {
        let resone = await fetch(api)
        let data = await resone.json()
        Showuser(data)
    } catch (error) {
        console.error(error);

    }
}


async function DeletUser(id) {
    try {
        await fetch(`${api}/${id}`, {
            method: "DELETE"
        })
        GetUser()
    } catch (error) {
        console.error(error);

    }
}




async function postUser(obj) {
    try {
        await fetch(api, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(obj)
        })
    } catch (error) {
        console.error(error);

    }
    GetUser()
}

function filt(el) {
    dialog.show()
    idx = el.id
    clock.innerHTML = "Edit"
    addForm["name"].value = el.name
    addForm["Email"].value = el.Email
    addForm["createdAt"].value = el.createdAt
    addForm["Adrees"].value = el.Adrees
    addForm["salary"].value = el.salary
}




addForm.onsubmit = (event) => {
    event.preventDefault()
    let obj = {
        name: addForm["name"].value,
        Email: addForm["Email"].value,
        createdAt: addForm["createdAt"].value,
        Adrees: addForm["Adrees"].value,
        salary: addForm["salary"].value,
    }
    if (clock.innerHTML == "Edit") {
        return Edituser(obj)
    }
    else {
        postUser(obj)
    }
    addForm.reset()
    clock.innerHTML = "Add"
}



async function Edituser(obj) {
    try {
        await fetch(`${api}/${idx}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(obj)
        })
        GetUser()
        dialog.close()
        clock.innerHTML = "Add"
    } catch (error) {
        console.error(error);

    }
}






function Showuser(data) {
    box.innerHTML = ""
    data.forEach((el) => {

        let tr = document.createElement("tr")
        let tdName = document.createElement("td")
        let tdEamil = document.createElement("td")
        let tdcreatedAt = document.createElement("td")
        let tdAdrees = document.createElement("td")
        let tdsalary = document.createElement("td")
        let tdActions = document.createElement("td")
        let btnDelet = document.createElement("button")
        let btnEdit = document.createElement("button")

        tdName.innerHTML = el.name
        tdEamil.innerHTML = el.Email
        tdcreatedAt.innerHTML = el.createdAt
        tdAdrees.innerHTML = el.Adrees
        tdsalary.innerHTML = el.salary
        btnDelet.innerHTML = "Delet"
        btnEdit.innerHTML = "Edit"

        btnDelet.classList = "btndel"
        btnEdit.classList = "btnEDitt"


        btnDelet.onclick = () => {
            DeletUser(el.id)
        }
        btnEdit.onclick = () => {
            filt(el)
        }


        tdActions.append(btnDelet, btnEdit)
        tr.append(tdName, tdEamil, tdcreatedAt, tdAdrees, tdsalary, tdActions)
        box.append(tr)
    });
}
GetUser()