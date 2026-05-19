const jokeContainer = document.getElementById("joke");
const p = document.getElementById("p")
const btn = document.getElementById("btn");
const wrapper = document.getElementById("wrapper")
const url = "https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,religious,political,racist,explicit&type=single";

let getJoke = () => {
    jokeContainer.classList.remove("fade")
    fetch(url)
    .then(data => data.json())
    .then(item =>{
        jokeContainer.textContent = `${item.joke}`;
        jokeContainer.classList.add('fade')
    });
}

// async function getJoke(){
//     const response = await fetch(url)
//     const data = response.json()

//     console.log(data)
//     wrapper.innerHTML = data.joke
// }
btn.addEventListener('click',getJoke);
getJoke();