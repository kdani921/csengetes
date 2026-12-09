import { updateClock } from "./util";

export function getRules(data) {
    console.log(data);

    let html = "";

    for (const key in data) {

        html += `
        <label>${data[key].title}
        <input type="radio" name="rules" value="${key}">
        </label>
        `;

    }

    document.querySelector(".options").innerHTML = html


}

export function renderClock() {
    const obj = updateClock()
    console.log(obj);

    document.querySelector(".clock").textContent = `${obj.hours}:${obj.minutes}`;
}