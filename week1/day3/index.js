var button=document.getElementById("submit")
button.addEventListener("click",handleclick)

function handleclick(){
    // alert("Button is triggered")
    var inputurl=document.getElementById("url").value
    var titleurl=document.getElementById("title").value
    var rating=document.getElementById("rating").value

    var moviecard=document.getElementById("moviecard")
    moviecard.innerHTML+=`
    <div class="card">
                <img src="${inputurl}" alt="">
                <p>Movie: ${titleurl}/p>
                <h3>Rating: ${rating}</h3>
    </div>
    `
}

