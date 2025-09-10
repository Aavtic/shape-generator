const genButton = document.getElementById("gen-button");
const square = document.getElementById("square");
const circle = document.getElementById("circle");
const rectangle = document.getElementById("rectangle");
const no_shapes_input = document.getElementById("no-shapes");
const genDiv = document.getElementById("gen-shapes");

genButton.onclick = () => {
    var no_shapes = Number(no_shapes_input.value);
    if (square.checked) {
        for (let i=0; i<no_shapes; i++) {
            console.log('appendedl square');
            const node = document.createElement('div');
            node.className = "square";
            genDiv.appendChild(node);
        }
    } 
    if (circle.checked) {
        for (let i=0; i<no_shapes; i++) {
            console.log('appended circle');
            const node = document.createElement('div');
            node.className = "circle";
            genDiv.appendChild(node);
        }
    } 
    if (rectangle.checked) {
        for (let i=0; i<no_shapes; i++) {
            console.log('appended rectangle');
            const node = document.createElement('div');
            node.className = "rectangle";
            genDiv.appendChild(node);
        }
    }
}
