import { getRules, renderClock } from './render'
import './style.css'
import { getData, url } from './util'

getData(url, getRules)
renderClock(); 
setInterval(renderClock, 1000);

document.querySelector(".options").addEventListener("change", renderClock);
document.querySelector(".refresh-btn").addEventListener("click", renderClock);
