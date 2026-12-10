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
