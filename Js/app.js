"use strict"
const $ = document;
let Body = $.querySelector('#body');

setInterval(() => {
    Body.style.background = `rgb(${Math.floor(Math.random() * 255)},${Math.floor(Math.random() * 255)},${Math.floor(Math.random() * 255)})`;
}, 1000)
