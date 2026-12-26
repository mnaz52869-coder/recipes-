 


const searchinput=document.getElementById('search-input');
const morebtn=document.getElementById('more-btn');
const recipes=document.getElementById('recipes');
const  clearbtn=document.getElementById('clear-btn');
 
morebtn.addEventListener('click',(event)=>{
    event.preventDefault();
    const query=searchinput.value;
    
    
    const item=document.createElement('p');
    item.textContent=query
    recipes.appendChild(item)

})

clearbtn.addEventListener('click',()=>{
    searchinput.value='';
    
})