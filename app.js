const plans = {
  pre: [
    ["Poniedziałek", "Rano 25-30 min marszobieg/spokojny bieg. Wieczorem judo.", ["Tempo rozmowne", "Nie ścigamy się", "Po judo 5 min rozciągania"]],
    ["Wtorek", "Taśmy + core 35-45 min.", ["Przysiad z taśmą 3x12", "Wiosłowanie 3x12", "Pompki 3 serie", "Dead bug 3x10/strona"]],
    ["Środa", "30-40 min spokojny bieg albo rower.", ["Jeśli nogi ciężkie: rower", "10 min mobilności"]],
    ["Czwartek", "Taśmy + mobilność 35-45 min.", ["Wykroki 3x10/strona", "RDL z taśmą 3x12", "Face pull 3x15", "Pallof press 3x12/strona"]],
    ["Piątek", "Lekki bieg 20-30 min.", ["Bardzo spokojnie", "Może być marszobieg"]],
    ["Sobota", "Dłuższy spokojny trening 40-60 min.", ["Bieg/marszobieg", "Bez ciśnienia na tempo"]],
    ["Niedziela", "Spacer, rower albo odpoczynek.", ["10-15 min mobilności"]]
  ],
  croatia: [
    ["Poniedziałek", "Lekki bieg 20-30 min albo spacer.", ["Urlop ma być aktywny, nie idealny"]],
    ["Wtorek", "Pływanie/spacer/rower.", ["Brak obowiązkowego treningu"]],
    ["Środa", "Bieg 25-40 min.", ["Rano, zanim zrobi się gorąco"]],
    ["Czwartek", "Mobilność 10 min + spacer.", ["Biodra, kostki, plecy"]],
    ["Piątek", "Krótki bieg 20-30 min lub podbiegi 6x20 s.", ["Tylko jeśli czujesz świeżość"]],
    ["Sobota", "Aktywny dzień: zwiedzanie, pływanie, psy.", ["To też liczy się jako trening"]],
    ["Niedziela", "Odpoczynek.", ["Białe wino nie kasuje planu ;)"]]
  ],
  after: [
    ["Poniedziałek", "Rano 30 min spokojny bieg. Wieczorem judo.", ["Tlenowo, bez zajeżdżania"]],
    ["Wtorek", "Taśmy siła całego ciała + core.", ["45 min", "RPE 7/10"]],
    ["Środa", "Bieg 35-45 min.", ["Spokojne tempo", "Na koniec 4 przebieżki po 60 m"]],
    ["Czwartek", "Taśmy + moc nóg.", ["Monster walk", "Przysiady", "Skoki 4x5", "Pallof press"]],
    ["Piątek", "Bieg regeneracyjny 25-35 min.", ["Ma być lekko"]],
    ["Sobota", "Długi bieg 50-75 min.", ["Stopniowo wydłużamy", "Cel: 10 km bez dramatu"]],
    ["Niedziela", "Rower/spacer/mobilność.", ["Regeneracja aktywna"]]
  ]
};

const exercises = [
  ["Przysiad z taśmą", "Stań na taśmie, końce trzymaj przy barkach. Zejdź do przysiadu, kolana prowadź nad stopami, plecy neutralnie. Wstań mocno napinając pośladki."],
  ["RDL / martwy ciąg z taśmą", "Stań na taśmie. Cofaj biodra, lekko ugnij kolana, plecy proste. Czujesz tył uda i pośladki. Nie zaokrąglaj pleców."],
  ["Wiosłowanie taśmą", "Zaczep taśmę lub stań na niej. Przyciągnij łokcie do żeber, ściągnij łopatki. Nie unoś barków do uszu."],
  ["Face pull", "Taśma na wysokości twarzy. Ciągnij do nosa/czoła, łokcie szeroko. Świetne na barki i postawę przy pracy biurowej."],
  ["Pallof press", "Taśma z boku. Stań stabilnie i wypchnij ręce przed siebie, nie pozwalając tułowiowi się skręcić. Core pod judo."],
  ["Dead bug", "Leżenie na plecach, lędźwie przyklejone do podłogi. Naprzemiennie opuszczaj rękę i nogę, wolno i kontrolowanie."],
  ["Monster walk", "Taśma nad kolanami lub przy kostkach. Półprzysiad, małe kroki w bok. Kolana nie uciekają do środka."],
  ["Plank", "Łokcie pod barkami, żebra schowane, pośladki napięte. To nie ma boleć w lędźwiach."]
];

const $ = id => document.getElementById(id);
let phase = localStorage.getItem("phase") || "pre";
$("phaseSelect").value = phase;

function dowName(){
  return ["Niedziela","Poniedziałek","Wtorek","Środa","Czwartek","Piątek","Sobota"][new Date().getDay()];
}
function renderToday(){
  const day = dowName();
  $("todayLabel").textContent = day;
  const item = plans[phase].find(x => x[0] === day) || plans[phase][0];
  $("todayWorkout").innerHTML = `<h3>${item[1]}</h3><ul>${item[2].map(x=>`<li>${x}</li>`).join("")}</ul>`;
}
function renderPlan(){
  $("planList").innerHTML = plans[phase].map(([d,main,points]) => {
    const key = `done_${phase}_${d}`;
    const done = localStorage.getItem(key)==="1";
    return `<div class="card day">
      <input class="check" type="checkbox" data-key="${key}" ${done?"checked":""}>
      <div><h3>${d}${done?'<span class="badge">zrobione</span>':''}</h3><p>${main}</p><ul>${points.map(p=>`<li>${p}</li>`).join("")}</ul></div>
    </div>`;
  }).join("");
  document.querySelectorAll(".check").forEach(ch => ch.onchange = e => {
    localStorage.setItem(e.target.dataset.key, e.target.checked ? "1":"0");
    renderPlan();
  });
}
function renderExercises(){
  $("exerciseList").innerHTML = exercises.map(([n,d]) => `<div class="card exercise"><h3>${n}</h3><p>${d}</p></div>`).join("");
}
function renderProgress(){
  const data = JSON.parse(localStorage.getItem("progress") || "[]");
  $("progressList").innerHTML = data.length ? data.slice().reverse().map(x =>
    `<p><b>${x.date}</b><br>Waga: ${x.weight||"-"} kg, pas: ${x.waist||"-"} cm, HR: ${x.hr||"-"}, plank: ${x.plank||"-"} s</p>`
  ).join("") : "<p>Brak zapisów.</p>";
}
document.querySelectorAll(".tab").forEach(btn => btn.onclick = () => {
  document.querySelectorAll(".tab,.view").forEach(x=>x.classList.remove("active"));
  btn.classList.add("active");
  $(btn.dataset.view).classList.add("active");
});
$("phaseSelect").onchange = e => { phase = e.target.value; localStorage.setItem("phase", phase); renderToday(); renderPlan(); };
$("completeToday").onclick = () => {
  const d = dowName();
  localStorage.setItem(`done_${phase}_${d}`, "1");
  renderPlan();
};
$("saveProgress").onclick = () => {
  const data = JSON.parse(localStorage.getItem("progress") || "[]");
  data.push({date:new Date().toLocaleDateString("pl-PL"), weight:$("weight").value, waist:$("waist").value, hr:$("hr").value, plank:$("plank").value});
  localStorage.setItem("progress", JSON.stringify(data));
  renderProgress();
};
$("notesBox").value = localStorage.getItem("notes") || "";
$("saveNotes").onclick = () => localStorage.setItem("notes", $("notesBox").value);
$("resetBtn").onclick = () => { if(confirm("Wyczyścić lokalne dane?")) { localStorage.clear(); location.reload(); } };
if("serviceWorker" in navigator){ navigator.serviceWorker.register("sw.js"); }
renderToday(); renderPlan(); renderExercises(); renderProgress();
