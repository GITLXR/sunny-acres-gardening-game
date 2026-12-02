"use strict";

const crops = [
  { name: "Carrot", icon: "🥕", cost: 3, value: 14, seconds: 24, color: "#f9e4cb" },
  { name: "Tomato", icon: "🍅", cost: 5, value: 28, seconds: 38, color: "#f7ded5" },
  { name: "Corn", icon: "🌽", cost: 8, value: 46, seconds: 54, color: "#f4ebbc" }
];
const stages = [
  ["Seed", "🌰", "#906137", "#efe1cb"],
  ["Sprout", "🌱", "#588333", "#e4efd1"],
  ["Growing", "🌿", "#287760", "#dcefe3"],
  ["Mature", "🪴", "#795588", "#efdfef"],
  ["Ready", "", "#a26711", "#ffedb4"]
];
const seasons = [
  ["Spring", "🌼", 1.1], ["Summer", "☀️", 1.2],
  ["Autumn", "🍂", 1], ["Winter", "❄️", 0.9]
];
const $ = id => document.getElementById(id);
const DAY = 15, LIMIT = 28 * DAY, WATER = 21;
const newBed = () => ({ type: null, growth: 0, water: 0 });
let mode = "preview", money, score, seeds, harvests, beds, elapsed, selected, lastTime;
const day = () => Math.min(28, Math.floor(elapsed / DAY) + 1);
const season = () => seasons[Math.floor((day() - 1) / 7)];
const say = message => { $("status").textContent = message; };

function reset() {
  money = 40;
  score = elapsed = 0;
  seeds = [3, 2, 1];
  harvests = [0, 0, 0];
  beds = Array.from({ length: 6 }, newBed);
  selected = 0;
}
function begin() {
  reset();
  mode = "playing";
  lastTime = performance.now();
  if ($("ending").open) $("ending").close();
  $("start").hidden = true;
  $("heading").textContent = "Sunny Acres";
  $("kicker").textContent = "✦   THE GARDEN CHALLENGE";
  $("intro").textContent = "Grow your garden to 500 coins before Day 28 ends.";
  $("fieldlabel").textContent = "6 soil beds";
  say("Carrot seeds selected. Click an empty bed to plant.");
  draw();
}
function end(won) {
  mode = "ended";
  $("result").textContent = won ? "A flourishing farm!" : "Winter has ended";
  $("endicon").textContent = won ? "🏆" : "❄️";
  $("reason").textContent = won ? "You reached 500 coins on Day " + day() + "." : "Day 28 is over. Your garden is ready for a new year.";
  $("summary").innerHTML = [["Final score", score], ["Coins", money], ["Total harvests", harvests.reduce((a,b) => a+b,0)]].map(([label,n]) => '<span><b>'+n+'</b>'+label+'</span>').join("");
  draw();
  $("ending").showModal();
}
// Split long clock ticks at season boundaries. Only the wet portion counts.
function advance(seconds) {
  while (seconds > 0 && elapsed < LIMIT) {
    const rate = season()[2];
    const step = Math.min(seconds, (Math.floor(elapsed / (7*DAY))+1)*7*DAY - elapsed, LIMIT-elapsed);
    for (const bed of beds) {
      if (bed.type !== null) bed.growth = Math.min(1, bed.growth + Math.min(step, bed.water)*rate/crops[bed.type].seconds);
      bed.water = Math.max(0, bed.water-step);
    }
    seconds -= step;
    elapsed += step;
  }
  if (elapsed >= LIMIT) end(false);
}
function sync() {
  if (mode !== "playing") return false;
  const now = performance.now();
  advance((now-lastTime)/1000);
  lastTime = now;
  return mode === "playing";
}
function tend(index) {
  if (!sync()) return;
  const bed = beds[index], crop = crops[bed.type];
  if (crop && bed.growth >= 1) {
    money += crop.value;
    score += crop.value * 2;
    harvests[bed.type]++;
    beds[index] = newBed();
    say(crop.name+" harvested! +"+crop.value+" coins and +"+(crop.value*2)+" score.");
    if (money >= 500) return end(true);
  } else if (selected === "water") {
    bed.water = WATER;
    say("Bed "+(index+1)+" watered for 21 seconds.");
  } else if (crop) {
    say(crop.name+(bed.water > 0 ? " is growing. Harvest when ready." : " needs water. Equip the watering can."));
  } else if (seeds[selected] > 0) {
    seeds[selected]--;
    bed.type = selected;
    say(crops[selected].name+" planted."+ (bed.water ? " This bed is watered." : " Equip the watering can and click the bed."));
  } else say("Your packet is empty. Buy a seed in the garden shed.");
  draw();
}
function setup() {
  crops.forEach((crop,i) => {
    const row = document.createElement("div");
    row.className = "pkt";
    row.innerHTML = '<button class="seedselect" style="--pkt:'+crop.color+'"><span class="veg">'+crop.icon+'</span><span><b>'+crop.name+'</b><small>'+crop.seconds+'s · earns '+crop.value+'</small></span><strong class="qty"></strong></button><button class="buy">Buy +1<span>🪙 '+crop.cost+'</span></button>';
    const [pick,buy] = row.querySelectorAll("button");
    pick.onclick = () => {
      if (!sync()) return;
      selected = i;
      say(crop.name+" selected. Click an empty bed to plant.");
      draw();
    };
    buy.setAttribute("aria-label","Buy one "+crop.name+" seed for "+crop.cost+" coins");
    buy.onclick = () => {
      if (!sync()) return;
      if (money < crop.cost) return say("You need "+crop.cost+" coins to buy this seed.");
      money -= crop.cost;
      seeds[i]++;
      selected = i;
      say(crop.name+" seed purchased and selected.");
      draw();
    };
    $("packets").append(row);
  });
  beds.forEach((_,i) => {
    const button = document.createElement("button");
    button.className = "bed";
    button.onclick = () => tend(i);
    $("beds").append(button);
  });
}
function draw() {
  $("coins").textContent = $("balance").textContent = money;
  $("score").textContent = score;
  $("goalbar").style.width = Math.min(100,money/5)+"%";
  const [name,icon,rate] = season();
  $("season").textContent = name;
  $("seasonIcon").textContent = icon;
  $("day").textContent = "Day "+day()+" of 28";
  $("bonus").textContent = rate === 1 ? "Standard growth" : "Growth "+(rate>1?"+":"")+Math.round((rate-1)*100)+"%";
  $("week").innerHTML = Array.from({length:7},(_,i)=>'<i class="'+(i<=(day()-1)%7?"on":"")+'"></i>').join("");
  beds.forEach((bed,i) => {
    const button = $("beds").children[i], crop = crops[bed.type];
    const [label,glyph,color,tint] = crop ? stages[Math.min(4,Math.floor(bed.growth*4))] : ["Empty","+","#8c836e","#eeeade"];
    button.disabled = mode !== "playing";
    button.className = "bed "+(bed.water>0?"wet ":"")+(crop?"":"empty");
    button.style.setProperty("--stage",color);
    button.style.setProperty("--tint",tint);
    const moisture = bed.water>0?"💧 Watered":"Dry soil";
    const title = crop ? crop.name : "Open bed";
    const percent = Math.floor(bed.growth*100);
    button.setAttribute("aria-label","Bed "+(i+1)+", "+title+", "+label+", "+percent+" percent, "+moisture);
    button.innerHTML = '<div class="bedtop">BED 0'+(i+1)+'<span class="moist">'+moisture+'</span></div><div class="soil"><span class="glyph">'+(glyph || crop.icon)+'</span></div><div class="bedfoot"><strong>'+title+'</strong><span class="stage">'+label.toUpperCase()+'</span></div><div class="track"><i style="width:'+percent+'%"></i></div>';
  });
  [...$("packets").children].forEach((row,i) => {
    const pick = row.firstElementChild;
    pick.classList.toggle("selected",selected===i);
    pick.setAttribute("aria-pressed",String(selected===i));
    pick.querySelector(".qty").textContent = seeds[i];
    pick.disabled = row.lastElementChild.disabled = mode !== "playing";
  });
  $("water").disabled = mode !== "playing";
  $("water").classList.toggle("selected",selected==="water");
  $("water").setAttribute("aria-pressed",String(selected==="water"));
  $("water").lastElementChild.textContent = selected==="water"?"Equipped":"Equip";
  $("harvests").innerHTML = crops.map((c,i)=>'<span aria-label="'+c.name+' harvested: '+harvests[i]+'" title="'+c.name+'">'+c.icon+' '+harvests[i]+'</span>').join("");
}
$("water").onclick = () => {
  if (!sync()) return;
  selected = "water";
  say("Watering can equipped. Click beds to refill their moisture.");
  draw();
};
$("start").onclick = $("again").onclick = begin;
$("ending").addEventListener("cancel",e=>e.preventDefault());
reset();
setup();
beds.forEach((bed,i)=>Object.assign(bed,{type:[0,1,2,1,2,0][i],growth:[1,.43,1,.13,.84,.6][i],water:i%3===0?0:14}));
draw();
setInterval(()=>{if(sync()) draw();},250);
