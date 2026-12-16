<<<<<<< HEAD
const url = "https://raw.githubusercontent.com/mkatay/json_bells/refs/heads/main/rules";
//export let adatok = {};

export async function getData() {
    try {
        const response = await fetch(url);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Hiba az adatok lekérésekor: ", error);
=======
export const url = "https://raw.githubusercontent.com/mkatay/json_bells/refs/heads/main/rules"

export async function getData(url, callback) {
    try {
        const response = await fetch(url);
        const data = await response.json();

        callback(data);
    } catch (error) {
        console.error("Hiba az adatok lekérésekor:", error);
>>>>>>> 229af1d7935f86444afad834d460a1d5106ba034
    }
}

export function updateClock() {
    const now = new Date();
<<<<<<< HEAD
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    return { hours, minutes };
}

function timeToMinutes(time) {
    const [hours, minutes] = time.split(':').map(Number)
    return hours * 60 + minutes
}

export function getLessonInfo(rules, currentTime) {
    const now = timeToMinutes(currentTime)
    for (const obj of rules) {
        const start = timeToMinutes(obj.from)
        const end = timeToMinutes(obj.to)
        if (now >= start && now < end) {
            return { type: 'óra', id: obj.id, from: obj.from, to: obj.to, remainig: end - start }
        }
        if (now < start) {
            return { type: 'szünet', nextLesson: obj.id, nextStart: obj.from, remaining: start - now}
        }
    }
    return {type:'vége'}
}
=======

    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");

    return {hours, minutes}
}

function toMinutes(timeStr) {
    const [h, m] = timeStr.split(":").map(Number);
    return h * 60 + m;
}

export function getStatusText(lessons, clockObj) {
    const currentMinutes = Number(clockObj.hours) * 60 + Number(clockObj.minutes);

    const getStart = (item) => item.from || item.start;
    const getEnd = (item) => item.to || item.end;

    if (currentMinutes < toMinutes(getStart(lessons[0]))) {
        return `Még nem kezdődött el a tanítás. Az 1. óra következik: <span>${getStart(lessons[0])}</span>-tól.`;
    }

    if (currentMinutes >= toMinutes(getEnd(lessons[lessons.length - 1]))) {
        return "Vége a tanításnak mára.";
    }

    for (let i = 0; i < lessons.length; i++) {
        const start = toMinutes(getStart(lessons[i]));
        const end = toMinutes(getEnd(lessons[i]));

        if (currentMinutes >= start && currentMinutes < end) {
            return `Jelenleg a(z) <span>${i + 1}.</span> óra tart (<span>${getEnd(lessons[i])}</span>-ig).`;
        }

        if (i < lessons.length - 1) {
            const nextStart = toMinutes(getStart(lessons[i + 1]));
            if (currentMinutes >= end && currentMinutes < nextStart) {
                return `Szünet van. A <span>${i + 2}.</span> óra következik: <span>${getStart(lessons[i + 1])}</span>-tól.`;
            }
        }
    }
}


>>>>>>> 229af1d7935f86444afad834d460a1d5106ba034
