let name = document.getElementById('name')
let soz = document.getElementById('soz')
let time = document.getElementById('time')
let editingIndex = -1;


function save() {
    let ism = document.getElementById('name').value
    soz.innerHTML = ism
    let arr = JSON.parse(localStorage.getItem('names'))
    if (!arr) {
        arr = []
    }

    if (editingIndex === -1) {
        arr.push(ism);
    } else {

        arr[editingIndex] = ism;
        editingIndex = -1;
       
    }

    localStorage.setItem('names', JSON.stringify(arr))

    document.getElementById('name').value = ''


    
    chiz()
}

function chiz() {
    let arr = JSON.parse(localStorage.getItem('names'))
    if (!arr) {
        arr = []
    }
    soz.innerHTML = `
        <tr>
            <th>№</th>
            <th>ish turi</th>
           <th>vaqti</th>
            <th>action</th>
       

        </tr>
    `
    arr.forEach((element, index) => {
        soz.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${element}</td>
                  <td></td>
               <td>
                 <button class="edit-btn" onclick="edit(${index})">Edit</button>
                 <button class="dalete-btn" onclick="dalete(${index})">Delete</button>
               </td>

            </tr>
        `
    })
}

chiz()


function dalete(i) {
    let arr = JSON.parse(localStorage.getItem('names'))
    arr.splice(i, 1)
    localStorage.setItem('names', JSON.stringify(arr))
    chiz()


}


function edit(index) {
    let arr = JSON.parse(localStorage.getItem('names'));
    document.getElementById('name').value = arr[index];
    editingIndex = index;
    chiz()

}



