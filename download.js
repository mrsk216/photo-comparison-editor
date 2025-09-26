const downloadBtn = document.querySelector("#download");

downloadBtn.addEventListener("click", function () {
  const editableImg = document.querySelector("#editableImg");
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  canvas.width = editableImg.naturalWidth;
  canvas.height = editableImg.naturalHeight;

  ctx.filter = editableImg.style.filter || "none";

  ctx.drawImage(editableImg, 0, 0, canvas.width, canvas.height);

  const link = document.createElement("a");
  link.download = "edited-image.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
});
