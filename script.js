// Task 1
//Primero seleccionar todo del task2 y asignarle un nombre porque lo vamos a usar 
//Despues crear el eventListener, desde ahi se crea una funcion que imprima el valor del input al innerHTML
const input1 = document.querySelector("#task1 input")
const button1 = document.querySelector("#task1 button")
const text1 = document.querySelector("#task1 #helloText")

console.log(input1,button1, text1);

//Se crea la funcion que indica que hacer cada vez que se de click al boton

button1.addEventListener('click', function (){
    text1.innerHTML = `Hello ${input1.value}!` //Text1 se definio arriba desde el html para seguir el id, o sea convertirlo en h3
    // ` ${} ` Para crear cadenas de texto
})

// Task 2


const div2 = document.querySelector("#task2")
const input2 = document.querySelector("#task2 #repeatInput")
const button2 = document.querySelector("#task2 button")
const text2 = document.querySelector("#task2 #helloRepeats")

button2.addEventListener('click', function(){
    const num = parseInt(input2.value)
    console.log(num)

    for (let i = 0; i < num; i++){
        const h3 = document.createElement("h3")
        h3.style.fontSize = `${12+i*12}px`
        h3.innerHTML = "Hello World"
        text2.append(h3)
    }
})


// Task 3
// Task 3: Calculate Circle Perimeter
const div3 = document.querySelector("#task3");
const input3 = document.querySelector("#task3 #radiusInput"); //Se selecciona el id, no el type
const button3 = document.querySelector("#task3 button");
const text3 = document.querySelector("#task3 #circleResult");

button3.addEventListener('click', function() { //Se hace el event listener sobre el boton porque se verifica el click
    const radius = parseFloat(input3.value); //importante el .value
    console.log(radius);

    if (isNaN(radius) || radius <= 0) {
        text3.innerHTML = "Please enter a valid positive radius!";
        return;
    }

    const perimeter = 2 * Math.PI * radius;
    text3.innerHTML = `The perimeter is: ${perimeter.toFixed(2)}`;
});
// Task 4
// Task 4: List Hyperlinks
const div4 = document.querySelector("#task4");
const links4 = div4.querySelectorAll("a");
const list4 = document.querySelector("#task4 #hyperlinksList");

window.addEventListener("load", function() {
    for (let i = 0; i < links4.length; i++) {
        const li = document.createElement("li");
        li.textContent = links4[i].href;
        list4.append(li);
    }
});


// Task 5

// Task 6


const children = [
    { name: "Anna", class: "3/A", age: 8 },
    { name: "Bence", class: "4/B", age: 9 },
    { name: "Cecilia", class: "2/C", age: 7 },
    { name: "David", class: "5/D", age: 10 },
    { name: "Emma", class: "1/E", age: 6 }
];

// Task 7
const booksList = [
    {
        author: "J.K. Rowling",
        title: "Harry Potter and the Philosopher's Stone",
        publicationYear: 1997,
        publisher: "Bloomsbury",
        isbn: "978-0747532743"
    },
    {
        author: "George Orwell",
        title: "1984",
        publicationYear: 1949,
        publisher: "Secker & Warburg",
        isbn: "978-0451524935"
    },
    {
        author: "Harper Lee",
        title: "To Kill a Mockingbird",
        publicationYear: 1960,
        publisher: "J. B. Lippincott & Co.",
        isbn: "978-0061120084"
    },
    {
        author: "F. Scott Fitzgerald",
        title: "The Great Gatsby",
        publicationYear: 1925,
        publisher: "Charles Scribner's Sons",
        isbn: "978-0743273565"
    },
    {
        author: "Leo Tolstoy",
        title: "War and Peace",
        publicationYear: 1869,
        publisher: "The Russian Messenger",
        isbn: "No ISBN"
    }
];

// Task 8

// Task 9

// Task 10

document.querySelectorAll("ul li a").forEach(function(link) {
    link.addEventListener("click", function(e) {
        e.preventDefault(); // Prevent the page from jumping to the link on click
        const targetId = this.getAttribute("href").substring(1); // Get the value of the "href" attribute without the "#" symbol
        const tasks = document.querySelectorAll(".task");
        tasks.forEach(function(task) {
            if (task.id === targetId) {
                task.classList.add("current");
            } else {
                task.classList.remove("current");
            }
        });
    });
});
