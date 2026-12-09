import { getRules, renderClock } from './render'
import './style.css'
import { getData, url } from './util'

getData(url, getRules)
setInterval(renderClock(),1000);