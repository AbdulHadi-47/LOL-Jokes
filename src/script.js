 const jokeDisplay = document.getElementById("joke-display")
 const btn = document.getElementById("btn")

 let delivery = "Null"
 let buttonState = "Next Joke"



async function getJoke() {
    const url = `https://v2.jokeapi.dev/joke/Programming?blacklistFlags=nsfw,religious,sexist`
    try {
       const response = await fetch(url)
       const data = await response.json()
       const type = data["type"]
       
       if (type === "single") { 
        const joke = data["joke"]
        console.log(joke)
        jokeDisplay.textContent = joke
       } else if (type === "twopart") {
        const setup = data['setup']
        delivery = data['delivery']
        buttonState = "Answer"
        btn.textContent = "Answer"
        jokeDisplay.textContent = setup
        }
       
    } catch (error) {
        console.log(error)
    }
}

btn.addEventListener("click", () => {
    if (buttonState === "Answer") {
            jokeDisplay.append(` \n Answer: ${delivery}`)
            btn.textContent = 'Next Joke'
            buttonState = "Next Joke"
       } else {
        getJoke()
       }
})

getJoke()