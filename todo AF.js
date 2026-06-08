const todolist=[{
  name:'make dinner',
  duedate:'2025-12-16'},
  {
    name:'wash dishes',
  duedate: '2025-12-16'}];

renderTodolist();

function renderTodolist()
{
let todolistHTML ='';

todolist.forEach((todoObject ,index) =>{
  const{name,duedate}=todoObject;

  const html= `
  <div> ${name}</div>
  <div>${duedate}</div>
  <button class="delete-todo-button js-delete-todo-button">Delete</button>
   `;
  todolistHTML+=html;
});

document.querySelector('.js-todo-list')
.innerHTML=todolistHTML;

document.querySelectorAll('.js-delete-todo-button')
  .forEach((deletebutton, index) => {
    deletebutton.addEventListener('click',() => {
      todolist.splice(index,1);
      renderTodolist();
    });
       
  });


}



document.querySelector('.js-add-todo-button').addEventListener('click',()=>{
addtodo();
});








function addtodo(){
  const inputelement =document.querySelector('.js-name-input');
  const name=inputelement.value;

  const dateInputElement=document.querySelector('.js-due-date-input');

  const duedate= dateInputElement.value;

  todolist.push({
    name,
    duedate
  } );
  
  inputelement.value='';

  renderTodolist();

}