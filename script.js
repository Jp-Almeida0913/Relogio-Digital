const swithTheme = document.getElementById(`switchTheme`);

swithTheme.addEventListener(`click`, (event) =>{
    document.body.classList.toggle("dark-mode")
})

function setHours (hours , minutes, seconds){
    document.getElementById(`horas`).innerHTML = `${hours} : ${minutes} : ${seconds}`;
}

function setDate (day, month, year, dayInWeek){
        switch (dayInWeek){
        case 0: 
            dayInWeek = "Domingo";
            break;
        case 1: 
            dayInWeek = "Segunda-Feira";
            break;
        case 2: 
            dayInWeek = "Terça-Feira";
            break;
        case 3: 
            dayInWeek = "Quarta-Feira";
            break;
        case 4: 
            dayInWeek = "Quinta-Feira";
            break;
        case 5: 
            dayInWeek = "Sexta-Feira";
            break;
        case 6: 
            dayInWeek = "Sábado";
            break;
    }

    document.getElementById(`data`).innerHTML = `${dayInWeek} , ${day}/${month}/${year}`;
}

function updateClock() {

    const date = new Date();

    const day = date.getDate();
    const dayInWeek = date.getDay();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();

    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();

    setDate(day, month, year, dayInWeek);
    setHours(hours, minutes, seconds);
}

updateClock();
setInterval(updateClock, 1000);