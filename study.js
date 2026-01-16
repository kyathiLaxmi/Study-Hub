function goHome() {
  window.location.href = "home.html";
}
let tasks = [];

let pdfDoc = null;
let pageNum = 1;
let scale = 1.2;

const canvas = document.getElementById("pdfCanvas");
const ctx = canvas.getContext("2d");

/* PAGE SWITCH */
function openPlanner(){
  dashboard.style.display="none";
  planner.style.display="block";
}
function goDashboard(){
  planner.style.display="none";
  dashboard.style.display="block";
}

/* ADD TASK */
function addTask(){
  let name = taskName.value;
  let h = +hh.value || 0;
  let m = +mm.value || 0;
  let s = +ss.value || 0;
  let file = taskFile.files[0];

  let total = h*3600 + m*60 + s;

  if(!name || total === 0 || !file){
    alert("Task, time & PDF required");
    return;
  }

  tasks.push({
    id:Date.now(),
    name,
    total,
    remaining:total,
    fileURL:URL.createObjectURL(file),
    running:false
  });

  render();
  taskName.value = hh.value = mm.value = ss.value = "";
  taskFile.value = "";
}

/* RENDER */
function render(){
  taskList.innerHTML="";
  tasks.forEach(t=>{
    let div = document.createElement("div");
    div.className="task";
    div.innerHTML=`
      <b>${t.name}</b>
      <div class="timer">${format(t.remaining)}</div>
      <button onclick="openPDF('${t.fileURL}')">📖 Read</button>
      <button onclick="start(${t.id})">▶ Start</button>
      <button onclick="pause(${t.id})">⏸ Pause</button>
      <button onclick="del(${t.id})">🗑 Delete</button>
    `;
    taskList.appendChild(div);
  });
}

/* PDF OPEN */
function openPDF(url){
  reader.style.display="block";
  pageNum = 1;

  pdfjsLib.getDocument(url).promise.then(pdf=>{
    pdfDoc = pdf;
    renderPage(pageNum);
  });
}

function renderPage(num){
  pdfDoc.getPage(num).then(page=>{
    let viewport = page.getViewport({scale});
    canvas.width = viewport.width;
    canvas.height = viewport.height;

    page.render({canvasContext:ctx, viewport});
    pageInfo.innerText = `Page ${num} / ${pdfDoc.numPages}`;
  });
}

function nextPage(){
  if(pageNum < pdfDoc.numPages){
    pageNum++;
    renderPage(pageNum);
  }
}
function prevPage(){
  if(pageNum > 1){
    pageNum--;
    renderPage(pageNum);
  }
}

/* ZOOM */
function zoomIn(){ scale += 0.2; renderPage(pageNum); }
function zoomOut(){ if(scale > 0.6){ scale -= 0.2; renderPage(pageNum); } }
function resetZoom(){ scale = 1.2; renderPage(pageNum); }

/* TIMER */
function start(id){
  let t = tasks.find(x=>x.id===id);
  if(t.running) return;
  t.running = true;

  t.int = setInterval(()=>{
    if(t.remaining > 0){
      t.remaining--;
      render();
    }else{
      clearInterval(t.int);
      t.running = false;

      document.getElementById("alarmSound").play();
      alert("⏰ Time completed! Take a break");

      if(navigator.vibrate){
        navigator.vibrate([300,200,300]);
      }
    }
  },1000);
}

function pause(id){
  let t = tasks.find(x=>x.id===id);
  clearInterval(t.int);
  t.running = false;
}

/* DELETE */
function del(id){
  tasks = tasks.filter(t=>t.id!==id);
  reader.style.display="none";
  render();
}

/* FORMAT */
function format(sec){
  let h = Math.floor(sec/3600);
  let m = Math.floor((sec%3600)/60);
  let s = sec%60;
  return `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
}
