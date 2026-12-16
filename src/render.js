<<<<<<< HEAD
import { updateClock } from "./util";

export function renderRules(data) {
    let html = "";
    let index = 0;
    for (const key in data) {
        html += `
        <label>
            <input type="radio" name="rules" value="${key}" ${index === 0 ? "checked" : ""}
            onchange="handleUpdate()">
            ${data[key].title}
        </label>
        `;
        index++;
    }
    document.querySelector(".class").innerHTML = html;
}

export function renderClock() {
    const obj = updateClock()
    document.querySelector(".clock").innerHTML = `<h1>${obj.hours}:${obj.minutes}</h1>`;
}
export function renderInfo(info){
    let html=""
    if(info.type=='óra'){
        html=`Jelenleg a ${info.id}.óra van .<br>
        Vége:${info.to}<br>
        Hátralevő idő: ${info.remaining} perc
        `
    }
    if(info.type=='szünet'){
        html=`Szünet van.<br>
        A ${info.nextLesson}.óra ${info.nextStart}-kor kezdődik.
        `
    }
    if(info.type=='Vége') html='Vége a tanításnak!'
    document.querySelector(".info").innerHTML=html;
}
=======
import { updateClock, getStatusText } from "./util";


let rulesData = null;

export function getRules(data) {
    console.log(data);
    rulesData = data; 

    let html = "";
    let first = true;

    for (const key in data) {
        html += `
        <label>
        <input type="radio" name="rules" value="${key}" ${first ? "checked" : ""}>
        ${data[key].title}
        </label>
        `;
        first = false;
    }

    document.querySelector(".options").innerHTML = html;
    renderClock(); 
}

export function renderClock() {
    const obj = updateClock();

    document.querySelector(".clock").textContent = `${obj.hours}:${obj.minutes}`;

    const selectedRadio = document.querySelector('input[name="rules"]:checked');
    if (rulesData && selectedRadio) {
        const selectedKey = selectedRadio.value;
        const ruleObj = rulesData[selectedKey];
        
        const lessons = Object.values(ruleObj).find(val => Array.isArray(val));
        
        if (lessons) {
            document.querySelector(".status").innerHTML = getStatusText(lessons, obj);
        }
    }
}
>>>>>>> 229af1d7935f86444afad834d460a1d5106ba034
