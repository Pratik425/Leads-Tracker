let myLeads = []

const inputEle = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const deleteBtn = document.getElementById("delete-btn")
const tabBtn = document.getElementById("tab-btn")
const ulEle = document.getElementById("ul-el")

// Load leads from chrome storage
chrome.storage.local.get(["myLeads"], function(result){
    if(result.myLeads){
        myLeads = result.myLeads
        render(myLeads)
    }
})

function render(leads){
    let listItems = ""
    for(let i = 0; i < leads.length; i++){
        listItems += `
            <li>
                <a href="${leads[i]}" target="_blank">${leads[i]}</a>
                <button class="delete-btn" data-index="${i}">✕</button>
            </li>
        `
    }
    ulEle.innerHTML = listItems
}

inputBtn.addEventListener("click", function(){
    myLeads.push(inputEle.value)

    chrome.storage.local.set({ myLeads: myLeads })
    render(myLeads)

    inputEle.value = ""
})

deleteBtn.addEventListener("dblclick", function(){
    chrome.storage.local.clear()
    myLeads = []
    render(myLeads)
})

ulEle.addEventListener("click", function(e){
    if(e.target.classList.contains("delete-btn")){
        const index = e.target.dataset.index

        myLeads.splice(index, 1)
        chrome.storage.local.set({ myLeads: myLeads })
        render(myLeads)
    }
})

tabBtn.addEventListener("click", function(){
    chrome.tabs.query({ active: true, currentWindow: true }, function(tabs){
        myLeads.push(tabs[0].url)
        chrome.storage.local.set({ myLeads: myLeads })
        render(myLeads)
    })
})
