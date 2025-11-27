var input_name = document.getElementById("name")
var input_age = document.getElementById("age")
var input_gender = document.getElementById("gender")
var input_course = document.getElementById("course")
var input_email = document.getElementById("e-mail")
var save = document.getElementById("res")

var table2 = document.getElementsByTagName("table")[1]

function save_data(){
    var disRow = document.createElement("tr")
    var disName = document.createElement("td")
    var disAge = document.createElement("td")
    var disGender = document.createElement("td")
    var disCourse = document.createElement("td")
    var disEmail = document.createElement("td")
    var disAction = document.createElement("td")

    disName.textContent = input_name.value
    disAge.textContent = input_age.value
    disGender.textContent = input_gender.value
    disCourse.textContent = input_course.value
    disEmail.textContent = input_email.value
    disAction.innerHTML = "<button onClick='this.parentElement.parentElement.remove()' id='del-btn'>Delete</button>"
    
    disRow.appendChild(disName)
    disRow.appendChild(disAge)
    disRow.appendChild(disGender)
    disRow.appendChild(disCourse)
    disRow.appendChild(disEmail)
    disRow.appendChild(disAction)

    table2.appendChild(disRow)
}