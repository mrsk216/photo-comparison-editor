function getValue() {
    var blur = document.getElementById("blur").value;
    var brightness = document.getElementById("brightness").value;
    var contrast = document.getElementById("contrast").value;
    var saturate = document.getElementById("saturate").value;
    var css = "blur(" + blur + "px) brightness(" + brightness + "%) contrast(" + contrast + "%) saturate(" + saturate + "%)";

    document.getElementById("editableImg").style.filter = css;
}