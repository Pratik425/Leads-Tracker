let myLeads = []
const inputEle = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const deleteBtn = document.getElementById("delete-btn")
const tabBtn = document.getElementById("tab-btn")
const ulEle = document.getElementById("ul-el")
const leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"))

if(leadsFromLocalStorage){
    myLeads = leadsFromLocalStorage
    render(myLeads)
}

function render(leads){
    let listItems = "";
    for(let i = 0; i < leads.length; i++){
        listItems += `
            <li><a href='${leads[i]}' target='_blank'>
                ${leads[i]}</a>
                <button class="delete-btn" data-index="${i}">✕</button>
            </li>
        `
    }
    ulEle.innerHTML = listItems
}

inputBtn.addEventListener("click", function(){
    myLeads.push(inputEle.value)

    localStorage.setItem("myLeads",JSON.stringify(myLeads))
    render(myLeads)

    inputEle.value = ""
})

deleteBtn.addEventListener("dblclick",function(){
    localStorage.clear();
    myLeads = []
    render(myLeads)
})

// “We attach the event listener to the parent <ul> using event delegation because the delete buttons are dynamically generated. Due to event bubbling, clicks on child elements propagate to the parent. The event object gives us access to event.target, allowing us to identify which specific delete button was clicked.”

ulEle.addEventListener("click",function(e){
    if(e.target.classList.contains("delete-btn")){
        const index = e.target.dataset.index

        myLeads.splice(index, 1)
        localStorage.setItem("myLeads",JSON.stringify(myLeads))
        render(myLeads)
    }
})

tabBtn.addEventListener("click",function(){
    chrome.tabs.query({active : true, currentWindow : true}, function(tabs){
        myLeads.push(tabs[0].url)
        localStorage.setItem("myLeads",JSON.stringify(myLeads))
        render(myLeads)
    })
})
