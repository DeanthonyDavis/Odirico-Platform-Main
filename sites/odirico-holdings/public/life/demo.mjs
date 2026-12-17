const demo=document.querySelector("[data-demo]");
if(demo){
  const tabs=[...demo.querySelectorAll("[data-tab]")], sample=demo.querySelector(".sample");
  let answer, note="F = ma\nForce is measured in newtons.",review=false,done=false,ends=0,elapsed=0,interval;
  const clock=()=>{
    const left=Math.max(0,ends?Math.ceil((ends-Date.now())/1000):1500-elapsed);
    const read=sample.querySelector("output");
    if(read)read.textContent=String(Math.floor(left/60)).padStart(2,"0")+":"+String(left%60).padStart(2,"0");
    if(!left&&ends){ends=0;elapsed=0;clearInterval(interval);sample.querySelector("[data-play]").textContent="Start again";}
  };
  function draw(tab) {
    for(const t of tabs)t.setAttribute("aria-pressed",String(tab===t.dataset.tab));
    clearInterval(interval);
    const goto=(k,label)=>`<button class="try" data-next="${k}">${label} →</button>`;
    const kicker=title=>`<p class="kicker">${title}</p>`;
    const choices=[7,12,16];
    if(tab==="study") {
      sample.innerHTML=kicker("Physics  /  Quick practice")+'<h2>Newton’s second law</h2>'+
        '<svg class="cart" viewBox="0 0 440 154" role="img" aria-label="A 4 kilogram cart accelerates to the right at 3 meters per second squared"><path stroke="currentColor" opacity=".45" d="M24 123H416"/><g stroke="#255775" stroke-width="2.4"><rect x="99" y="47" width="123" height="56" rx="7" fill="#d9e9f4"/><path d="M90 103h141" stroke-width="4"/><g fill="#fff"><circle cx="119" cy="113" r="10"/><circle cx="202" cy="113" r="10"/></g><path d="M245 78h106m-10-9 10 9-10 9" fill="none" stroke-linecap="round"/></g><g fill="currentColor" font-size="15" text-anchor="middle"><text x="160" y="81">4 kg</text><text x="296" y="63">3 m/s²</text></g></svg>'+
        '<p>What net force acts on the cart?</p><div class="choices">'+choices.map(x=>`<button data-answer="${x}" aria-pressed="${answer===x}">${x} N</button>`).join("")+"</div>"+
        (answer?kicker(answer===12?"Correct · 4 × 3 = 12 N":"Review · Force = mass × acceleration")+goto("notebook","Write a linked note"):"");
    } else if(tab==="notebook"){
      sample.innerHTML=kicker("Linked to Study Studio")+'<h2>Newton’s second law</h2><label>Sample notes<textarea maxlength="800" rows="5"></textarea></label>'+goto("focus","Start a focus session");
      const field=sample.querySelector("textarea");field.value=note;field.oninput=()=>{note=field.value;};
    } else if(tab==="focus"){
      sample.innerHTML=kicker("Focus  /  Mechanics")+'<h2>Newton’s second law</h2><output></output><button data-play class="try">'+(ends?"Pause":"Start timer")+'</button> '+goto("tasks","Plan a review");
      clock();interval=setInterval(clock,1000);
      sample.querySelector("[data-play]").onclick=event=>{
        if(ends){elapsed=1500-Math.ceil((ends-Date.now())/1000);ends=0;}else ends=Date.now()+1000*(1500-elapsed);
        event.target.textContent=ends?"Pause":"Resume";clock();
      };
    } else if(tab==="tasks"){
      sample.innerHTML=kicker("Tasks  /  Study")+'<h2>Tomorrow</h2><div class="example">'+
        (review?'<label><input type="checkbox" '+(done?"checked":"")+'> Review Newton’s second law</label>':'Review Newton’s second law<br><button class="try" data-add>Add to Tasks</button>')+"</div>"+goto("study","Back to lesson");
      const add=sample.querySelector("[data-add]");
      if(add)add.onclick=()=>{review=true;draw(tab);};
      else sample.querySelector("input").onchange=e=>{done=e.target.checked;};
    } else {
      const cards={calendar:["Calendar","Tuesday","9:00  ·  Mechanics practice","9:30  ·  Review notes"],finance:["Finance","Study budget","Books     $48","Supplies     $12"],health:["Health","Training log","Morning walk   ·   20 min","Stretching   ·   10 min"],journal:["Journal","Today’s entry","The second practice set felt easier.","I’ll review the formula tomorrow."],brain:["Second Brain","Linked ideas","Newton’s second law","Related notes  ·  Force and acceleration"],compass:["Compass","Quarterly goals","Finish mechanics practice","Review three weak topics"]};
      const [title,heading,...lines]=cards[tab];sample.innerHTML=kicker(title+"  /  Sample")+`<h2>${heading}</h2>`+lines.map(l=>`<p class="example">${l}</p>`).join("")+goto("study","View lesson");
    }
  }
  demo.addEventListener("click",e=>{
    const el=e.target.closest("button");if(!el)return;
    const {tab,next,answer:value}=el.dataset;
    if(value){answer=Number(value);draw("study");sample.querySelector('[data-answer="'+value+'"]').focus();}
    if(tab||next){draw(tab||next);if(next)tabs.find(t=>t.dataset.tab===next).focus();}
  });
  draw(demo.dataset.demo);
}
