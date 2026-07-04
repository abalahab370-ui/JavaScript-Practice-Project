

const itemNameInput = document.getElementById("itemName");
const priceInput = document.getElementById("price");
const quantityInput = document.getElementById("quantity");
const taxInput = document.getElementById("tax");
const dateInput = document.getElementById("date");
const Additeam = document.getElementById("iteamAdd");
const resultText = document.getElementById("resultText");
const view =  document.getElementById("list") ;
const totalSpent = document.getElementById("summaryText") ;


function calculateTotal() {
    const price = Number(priceInput.value);
    const quantity = Number(quantityInput.value);
    const tax = Number(taxInput.value) / 100;
    const subtotal = price * quantity;
    const total = subtotal + subtotal * tax;

    const itemName = itemNameInput.value.trim() || "this item";
    resultText.textContent = `Total spent for ${itemName}: $${total.toFixed(2)}`;
}

//Additeam.addEventListener("click", calculateTotal);



[itemNameInput, priceInput, quantityInput, taxInput].forEach((input) => {
    input.addEventListener("input", calculateTotal);
});

class Iteam  {
      constructor (name, price, quantity, date , tax) {
        this.id = crypto.randomUUID() ;
        this.name = name;
        this.price = price;
        this.quantity = quantity;
        this.date = date;
        this.tax = tax;
      }
}

const SavingIteam = () => {
    const item = new Iteam(
        itemNameInput.value,
        Number(priceInput.value),
        Number(quantityInput.value),
        dateInput.value,
        Number(taxInput.value)
    );

    for (let j = 0; j < localStorage.length; j++) {
        const storedItem = JSON.parse(localStorage.getItem(localStorage.key(j)));

        if ( item.name === storedItem.name && item.date === storedItem.date && item.price === storedItem.price && item.quantity === storedItem.quantity && item.tax === storedItem.tax) {
            console.log("Item already exists.");
            return;
        }
    }

    localStorage.setItem(item.id, JSON.stringify(item));
    addtoList(view , item);
    console.log("Item saved:", item);
};

Additeam.addEventListener("click" , () => {
  SavingIteam() ;
}
)

const clearList = () => {

    while (view.lastChild ) {
      view.lastChild.remove() ;
    } 
    localStorage.clear() ;
    const newdiv = document.createElement("div") ;
    newdiv.classList.add("no-items") ;
    newdiv.textContent = "No items added yet." ;
    view.appendChild(newdiv) ;
}

document.getElementById("clearList").addEventListener("click", () => {
    clearList();
});

function addtoList ( parent , item) {
      const lastdiv = document.querySelector(".no-items") ;
        if (lastdiv) {
            lastdiv.remove() ;
        }
      const newitem = document.createElement("li") ;
      const text = document.createElement("p") ;
      const id = item.id ;
      newitem.dataset.id = id ;
      text.textContent = `Item: ${item.name}, Price: $${item.price.toFixed(2)}, Quantity: ${item.quantity}, Date: ${item.date}, Tax: ${item.tax}%` ;
      parent.appendChild(newitem) ;
      newitem.appendChild(text) ;
      const div = document.createElement("div") ;
      div.classList.add("button-container") ;
      newitem.appendChild(div) ;
      const deleteButton = document.createElement("button") ;
      const modifyButton = document.createElement("button") ;
      modifyButton.textContent = "Modify item" ;
      modifyButton.classList.add("modify-button") ;
      div.appendChild(modifyButton) ;

      deleteButton.textContent = "Delete item" ;
      deleteButton.classList.add("delete-button") ;
      div.appendChild(deleteButton) ;

      // event Listener For Buttons :

      modifyButton.addEventListener("click" , () => {
        const parent = modifyButton.parentElement.parentElement ;
        text.style.display = "none" ;
        const id = parent.dataset.id ;
        let modifyedItem = item ;
        const modifyingBlock = document.createElement("div") ;
        modifyingBlock.classList.add("modifying-block") ;
        modifyingBlock.innerHTML = `
            <label for="modifyName">Item Name:</label>
            <input type="text" class="modifyName" value="${item.name}">
            <label for="modifyPrice">Price:</label>
            <input type="number" class="modifyPrice" value="${item.price}">
            <label for="modifyQuantity">Quantity:</label>
            <input type="number" class="modifyQuantity" value="${item.quantity}">
            <label for="modifyDate">Date:</label>
            <input type="date" class="modifyDate" value="${item.date}">
            <label for="modifyTax">Tax (%):</label>
            <input type="number" class="modifyTax" value="${item.tax}">
            <button class="saveChanges">Save Changes</button>
        `;
        parent.appendChild(modifyingBlock) ;
        div.style.display = "none" ;
        //modifyButton.remove() ;
        //deleteButton.remove() ;
        const saveChangesButton = modifyingBlock.querySelector(".saveChanges") ;
        saveChangesButton.addEventListener("click" , () => {
            modifyedItem.name = modifyingBlock.querySelector(".modifyName").value ;
            modifyedItem.price = Number(modifyingBlock.querySelector(".modifyPrice").value) ;
            modifyedItem.quantity = Number(modifyingBlock.querySelector(".modifyQuantity").value) ;
            modifyedItem.date = modifyingBlock.querySelector(".modifyDate").value ;
            modifyedItem.tax = Number(modifyingBlock.querySelector(".modifyTax").value) ;
            localStorage.setItem(id , JSON.stringify(modifyedItem)) ;
            text.textContent = `Item: ${modifyedItem.name}, Price: $${modifyedItem.price.toFixed(2)}, Quantity: ${modifyedItem.quantity}, Date: ${modifyedItem.date}, Tax: ${modifyedItem.tax}%` ;
            text.style.display = "block" ;
            //parent.textContent = `Item: ${modifyedItem.name}, Price: $${modifyedItem.price.toFixed(2)}, Quantity: ${modifyedItem.quantity}, Date: ${modifyedItem.date}, Tax: ${modifyedItem.tax}%` ;
            modifyingBlock.remove() ;
            div.style.display = "flex" ;
            //div.appendChild(modifyButton) ;
            //div.appendChild(deleteButton) ;
            expenseSummary() ;
        })
      })


      deleteButton.addEventListener("click", () => {
            const parent = deleteButton.parentElement.parentElement ;
            const id = parent.dataset.id ;
            localStorage.removeItem(id) ;
            parent.remove() ;
            div.remove() ;
            deleteButton.remove() ;
            modifyButton.remove() ;
            if (view.children.length === 0) {
                    const newdiv = document.createElement("div") ;
                     newdiv.classList.add("no-items") ;
                     newdiv.textContent = "No items added yet." ;
                    view.appendChild(newdiv) ;
            }
            expenseSummary() ;
    } )
    expenseSummary() ;
}

const expenseSummary = () => {

    let total = 0;

    for (let i = 0; i < localStorage.length; i++) {

        const item = JSON.parse(localStorage.getItem(localStorage.key(i)));

        total += item.price * item.quantity +
                 (item.price * item.quantity * item.tax / 100);
    }

    totalSpent.textContent = `Total spent: $${total.toFixed(2)}`;
};

const loadItemsFromLocalStorage = () => {
    if (localStorage.length ===0) {
        return;
    } else {
        for ( let i=0 ; i < localStorage.length ; i++) {
            const item = JSON.parse(localStorage.getItem(localStorage.key(i))) ;
            addtoList(view , item) ;
        }
    }
}

loadItemsFromLocalStorage() ;