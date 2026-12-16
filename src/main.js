<<<<<<< HEAD
import { renderClock, renderInfo, renderRules } from './render';
import './style.css';
import { getData, getLessonInfo } from './util';


/*getData(url, getRules);
setInterval(renderClock, 1000);

window.frissit = function frissit() {
  getInfo(adatok);
}*/

let rulesData = null

window.init = async function init() {
  rulesData = await getData()
  //rádió gombok renderelése
  renderRules(rulesData)
  handleUpdate()
  setInterval(handleUpdate,60000)

}

init()

window.handleUpdate = function handleUpdate() {
  let selected = document.querySelector('input[name="rules"]:checked').value;
  const rules = rulesData[selected].rules;
  const now = new Date();
  //now.setHours(20,5,0,0)
  const currentTime=`${String (now.getHours()).padStart(2,"0")}: ${String (now.getMinutes()).padStart(2,"0")}`
  //rendelerjuk az idot
  renderClock(currentTime)
  const info=getLessonInfo(rules, currentTime)
  //render info
  renderInfo(info)

}

=======
import { getRules, renderClock } from './render'
import './style.css'
import { getData, url } from './util'

getData(url, getRules)
renderClock(); 
setInterval(renderClock, 1000);

document.querySelector(".options").addEventListener("change", renderClock);
document.querySelector(".refresh-btn").addEventListener("click", renderClock);
>>>>>>> 229af1d7935f86444afad834d460a1d5106ba034
