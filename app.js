const genButton = document.getElementById("gen-button");
const square = document.getElementById("square");
const circle = document.getElementById("circle");
const rectangle = document.getElementById("rectangle");
const no_shapes_input = document.getElementById("no-shapes");
const genDiv = document.getElementById("gen-shapes");
let number = 1;

genButton.onclick = () => {
    var no_shapes = Number(no_shapes_input.value);
    if (square.checked) {
        for (let i=0; i<no_shapes; i++) {
            const node = document.createElement('div');
            genDiv.appendChild(node);
            node.className = "square shape";

            node.innerText = number;
            number++
        }
    } 
    if (circle.checked) {
        for (let i=0; i<no_shapes; i++) {
            const node = document.createElement('div');
            node.className = "circle shape";
            node.innerText = number;
            number++;
            genDiv.appendChild(node);
        }
    } 
    if (rectangle.checked) {
        for (let i=0; i<no_shapes; i++) {
            const node = document.createElement('div');
            node.className = "rectangle shape";
            node.innerText = number;
            number++;
            genDiv.appendChild(node);
        }
    }
}
