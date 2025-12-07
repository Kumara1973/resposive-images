window.onresize = screenScale
window.onload = screenScale
function screenScale(){
    w = window.innerWidth
    document.getElementById("width").innerHTML = w
    h = window.innerHeight
    document.getElementById("height").innerHTML = h
}

