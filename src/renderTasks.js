import { AppManager } from "./state.js";

const display = document.querySelector('display');
const app = AppManager;


const ul = document.createElement('ul');
ul.innerHTML = `<li>hello</li>`

display.append(ul)