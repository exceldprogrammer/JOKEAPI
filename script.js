const jokeButton = document.getElementById('jokeButton');
const jokeDisplay = document.getElementById('jokeDisplay');
const msg = document.getElementById('msg');

jokeButton.addEventListener('click', getJoke);


async function getJoke(){
    try{
        const response = await fetch("https://v2.jokeapi.dev/joke/Any")
        const data = await response.json();
        console.log(data);
        if(data.type === "single"){
            jokeDisplay.innerHTML = `<p>${data.joke}</p>`;
        }   else if(data.type === "twopart"){
            jokeDisplay.innerHTML = `<p>${data.setup}</p><p>${data.delivery}</p>`;
        }



    }catch(error){
        console.log(error);
    }
    
}

