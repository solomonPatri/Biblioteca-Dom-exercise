let hidebutton = document.querySelector('#toggleList');
let dramabooks= document.querySelector('.drama-books');
let romanticbooks= document.querySelector('.romantic-books');
let actionbooks= document.querySelector('.action-books');
let btndrama = document.querySelector('.bt-drama');
let btnromantic = document.querySelector('.bt-romantic');
let btnaction = document.querySelector('.bt-action');
let booklist = document.querySelector('#list-books');
let btnall = document.querySelector('.bt-all');





  hidebutton.addEventListener('click',e=>{

        booklist.classList.toggle("hide");
      
        if(lista.classList.contains("hide")){

            hidebutton.textContent="show";
        }else{

            hidebutton.textContent="hide";
        }
    });

btndrama.addEventListener('click', e => {

    dramabooks.classList.toggle("hide-drama");

    romanticbooks.classList.add("hide-romantic");
    actionbooks.classList.add("hide-action");
});

btnromantic.addEventListener('click', e => {

    romanticbooks.classList.toggle("hide-romantic");

    dramabooks.classList.add("hide-drama");
    actionbooks.classList.add("hide-action");
});

btnaction.addEventListener('click', e => {

    actionbooks.classList.toggle("hide-action");

    dramabooks.classList.add("hide-drama");
    romanticbooks.classList.add("hide-romantic");
});


