



console.log("BackEnd is running")

function itemTemplate(item){
return `
<li class="list-group-item list-group-item-info d-flex align-items-center justify-content-between">

        <span class="item-text"> ${item.reja}</span>

        <div>
            <button data-id ="${item._id}"
            class="edit-me btn btn-secondary btn-sm mr-1">
                Ozgartirish
            </button>

            <button data-id ="${item._id}"
            class="delete-me btn btn-danger btn-sm">
                Ochirish
            </button>
        </div>

    </li>`
} 

let createField = document.getElementById("create-field")

document
.getElementById("create-form") 
.addEventListener("submit", function(e) {
    e.preventDefault()


axios

.post("/create-item", { reja: createField.value })
.then((response) => {
document.getElementById("item-list") .insertAdjacentHTML ("beforeend", itemTemplate(response.data))

createField.value = "";
createField.focus();
})
.catch((err) => {
    console.log("try again")
})


});


// Delete done //

document.addEventListener("click", function(e) {
   
    console.log("cliik ishladi")
    if (e.target.classList.contains("delete-me")) {
       if (confirm("aniq ochirmoqchimisz")){
      
        axios.post("/delete-item", { 
            id: e.target.getAttribute("data-id")
        })
        .then((respose) => {
            console.log("delete yopildi");
            e.target.parentElement.parentElement.remove()
        
        })
    
        .catch((err) => {
            console.log(err)
        });
    }

}

// edit operation //

 console.log("cliik ishladi")
    if (e.target.classList.contains("edit-me")) {
 
      let userInput = prompt(                                           
        "Ozgarishni kiriting ",
        e.target.parentElement.parentElement.querySelector(".item-text").innerHTML
      );
      if (userInput) {

             axios
             .post("/edit-item", { 
            id: e.target.getAttribute("data-id"),
            new_input:userInput,
        })

        .then((response) => {
           e.target.parentElement.parentElement.querySelector(".item-text").innerHTML = userInput;
        
        })
        .catch((err) => {
            console.log("Qaytadan harakat qilin")
        });
      }
    }
});

// delete all //

document.getElementById("clean-all").addEventListener("click", function() {
    axios
.post ("/delete-all",{ delete_all:true })
.then(respose => {
alert(respose.data.state);
document.location.reload()
})
});
        
     









  
  