const demo = document.querySelector("[data-demo]");
if (demo) {
  const tabs = [...demo.querySelectorAll("[data-tab]")],
    sample = demo.querySelector(".sample");
  let answer,
    note = "F = ma\nForce is measured in newtons.",
    review = false,
    done = false,
    ends = 0,
    elapsed = 0,
    interval;
  const minutes = [20, 35, 15, 45, 30],
    activities = ["Walk", "Swim", "Stretching", "Cycling", "Walk"];
  const original = "The second practice set felt easier. I’ll review the formula tomorrow.";
  let journal = original,
    idea = 0,
    day = 2,
    slot = 0,
    conflict = false,
    limit = 90;
  const milestones = [true, false, false];
  const clock = () => {
    const left = Math.max(0, ends ? Math.ceil((ends - Date.now()) / 1000) : 1500 - elapsed);
    const read = sample.querySelector("output");
    if (read)
      read.textContent =
        String(Math.floor(left / 60)).padStart(2, "0") + ":" + String(left % 60).padStart(2, "0");
    if (!left && ends) {
      ends = 0;
      elapsed = 0;
      clearInterval(interval);
      sample.querySelector("[data-play]").textContent = "Start again";
    }
  };
  function draw(tab) {
    const link = demo.querySelector(".screen-link");
    if (link && tabs.some(t => t.dataset.tab === tab)) link.href = "/life/screens/" + tab + ".png";
    for (const t of tabs) t.setAttribute("aria-pressed", String(tab === t.dataset.tab));
    clearInterval(interval);
    const goto = (k, label) => `<button class="try" data-next="${k}">${label} →</button>`;
    const kicker = (title) => `<p class="kicker">${title}</p>`;
    const choices = [7, 12, 16];
    if (tab === "study") {
      sample.innerHTML =
        kicker("Physics  /  Quick practice") +
        "<h2>Newton’s second law</h2>" +
        '<svg class="cart" viewBox="0 0 440 154" role="img" aria-label="A 4 kilogram cart accelerates to the right at 3 meters per second squared"><path stroke="currentColor" opacity=".45" d="M24 123H416"/><g stroke="#255775" stroke-width="2.4"><rect x="99" y="47" width="123" height="56" rx="7" fill="#d9e9f4"/><path d="M90 103h141" stroke-width="4"/><g fill="#fff"><circle cx="119" cy="113" r="10"/><circle cx="202" cy="113" r="10"/></g><path d="M245 78h106m-10-9 10 9-10 9" fill="none" stroke-linecap="round"/></g><g fill="currentColor" font-size="15" text-anchor="middle"><text x="160" y="81">4 kg</text><text x="296" y="63">3 m/s²</text></g></svg>' +
        '<p>What net force acts on the cart?</p><div class="choices">' +
        choices
          .map((x) => `<button data-answer="${x}" aria-pressed="${answer === x}">${x} N</button>`)
          .join("") +
        "</div>" +
        (answer
          ? kicker(answer === 12 ? "Correct · 4 × 3 = 12 N" : "Review · Force = mass × acceleration") +
            goto("notebook", "Write a linked note")
          : "");
    } else if (tab === "notebook") {
      sample.innerHTML =
        kicker("Linked to Study Studio") +
        '<h2>Newton’s second law</h2><label>Sample notes<textarea maxlength="800" rows="5"></textarea></label>' +
        goto("focus", "Start a focus session");
      const field = sample.querySelector("textarea");
      field.value = note;
      field.oninput = () => {
        note = field.value;
      };
    } else if (tab === "focus") {
      sample.innerHTML =
        kicker("Focus  /  Mechanics") +
        '<h2>Newton’s second law</h2><output></output><button data-play class="try">' +
        (ends ? "Pause" : "Start timer") +
        "</button> " +
        goto("tasks", "Plan a review");
      clock();
      interval = setInterval(clock, 1000);
      sample.querySelector("[data-play]").onclick = (event) => {
        if (ends) {
          elapsed = 1500 - Math.ceil((ends - Date.now()) / 1000);
          ends = 0;
        } else ends = Date.now() + 1000 * (1500 - elapsed);
        event.target.textContent = ends ? "Pause" : "Resume";
        clock();
      };
    } else if (tab === "tasks") {
      sample.innerHTML =
        kicker("Tasks  /  Study") +
        '<h2>Tomorrow</h2><div class="example">' +
        (review
          ? '<label><input type="checkbox" ' +
            (done ? "checked" : "") +
            "> Review Newton’s second law</label>"
          : 'Review Newton’s second law<br><button class="try" data-add>Add to Tasks</button>') +
        "</div>" +
        goto("study", "Back to lesson");
      const add = sample.querySelector("[data-add]");
      if (add)
        add.onclick = () => {
          review = true;
          draw(tab);
          sample.querySelector("input").focus();
        };
      else
        sample.querySelector("input").onchange = (e) => {
          done = e.target.checked;
        };
    } else if (tab === "finance") {
      sample.innerHTML =
        kicker("Finance  /  Sample budget") +
        "<h2>Study supplies</h2>" +
        "<p>Books and supplies cost $60 this month. Try a different budget to see what’s left.</p>" +
        '<div class="example"><label for="limit">Monthly budget</label> <strong id="amount"></strong>' +
        '<input id="limit" type="range" min="40" max="140" step="5" value="' +
        limit +
        '">' +
        '<div class="preview-stat"><span>Books</span><strong>$48</strong></div><div class="preview-stat"><span>Supplies</span><strong>$12</strong></div></div>' +
        '<p data-balance role="status"></p>';
      const field = sample.querySelector("#limit");
      field.oninput = () => {
        limit = field.valueAsNumber;
        field.setAttribute("aria-valuetext", "$" + limit);
        sample.querySelector("#amount").textContent = "$" + limit;
        sample.querySelector("[data-balance]").textContent =
          limit < 60
            ? "$" + (60 - limit) + " over budget"
            : limit === 60
              ? "Budget used in full"
              : "$" + (limit - 60) + " remaining";
      };
      field.oninput();
    } else if (tab === "calendar") {
      sample.innerHTML =
        kicker("Calendar  /  Sample day") +
        "<h2>Tuesday morning</h2><p>Choose a time for a 25 minute review.</p>" +
        '<div class="choices">' +
        ["9:00", "9:30", "10:00"]
          .map(
            (time, i) =>
              '<button data-time="' + i + '" aria-pressed="' + (slot === i) + '">' + time + "</button>",
          )
          .join("") +
        "</div>" +
        '<div class="agenda" aria-label="Morning schedule">' +
        ["9:00", "9:30", "10:00"]
          .map(
            (time, i) =>
              "<div><strong>" +
              time +
              "</strong><span>" +
              (i === 1 ? "Lab meeting" : slot === i ? "Mechanics review" : "Available") +
              "</span></div>",
          )
          .join("") +
        '</div><p role="status" data-agenda>' +
        (conflict
          ? "That time overlaps the lab meeting. Your original time is unchanged."
          : "Review scheduled at " + (slot === 0 ? "9:00" : "10:00") + ".") +
        "</p>";
      for (const b of sample.querySelectorAll("[data-time]"))
        b.onclick = () => {
          const selected = Number(b.dataset.time);
          conflict = selected === 1;
          if (!conflict) slot = selected;
          draw(tab);
          sample.querySelector('[data-time="' + selected + '"]').focus();
        };
    } else if (tab === "health") {
      sample.innerHTML =
        kicker("Health  /  Sample activity") +
        "<h2>Time in motion</h2>" +
        '<p>Choose a day to see the activity log.</p><div class="day-plot">' +
        ["Mon", "Tue", "Wed", "Thu", "Fri"]
          .map(
            (label, i) =>
              '<button aria-label="' +
              label +
              ", " +
              minutes[i] +
              ' minutes" data-day="' +
              i +
              '" aria-pressed="' +
              (day === i) +
              '">' +
              minutes[i] +
              '<svg viewBox="0 0 34 80" aria-hidden="true"><rect x="7" y="' +
              (80 - minutes[i] * 1.5) +
              '" width="20" height="' +
              minutes[i] * 1.5 +
              '" rx="5" fill="currentColor"/></svg>' +
              label +
              "</button>",
          )
          .join("") +
        '</div><p class="example" data-training>' +
        activities[day] +
        " · " +
        minutes[day] +
        " minutes</p>";
      for (const b of sample.querySelectorAll("[data-day]"))
        b.onclick = () => {
          day = Number(b.dataset.day);
          draw(tab);
          sample.querySelector('[data-day="' + day + '"]').focus();
        };
    } else if (tab === "compass") {
      const goals = ["Take a practice quiz", "Review three topics", "Finish the mock exam"];
      const count = milestones.filter(Boolean).length;
      sample.innerHTML =
        kicker("Compass  /  Sample roadmap") +
        "<h2>Finish mechanics</h2><p data-progress>" +
        count +
        " of 3 milestones complete</p>" +
        '<progress aria-label="Milestones complete" value="' +
        count +
        '" max="3"></progress>' +
        goals
          .map(
            (goal, index) =>
              '<label class="milestone"><input data-goal="' +
              index +
              '" type="checkbox" ' +
              (milestones[index] ? "checked" : "") +
              ">" +
              goal +
              "</label>",
          )
          .join("") +
        goto("study", "Try the quiz");
      for (const box of sample.querySelectorAll("[data-goal]"))
        box.onchange = () => {
          const i = Number(box.dataset.goal);
          milestones[i] = box.checked;
          draw(tab);
          sample.querySelector('[data-goal="' + i + '"]').focus();
        };
    } else if (tab === "journal") {
      sample.innerHTML =
        kicker("Journal  /  Sample entry") +
        "<h2>What clicked today?</h2>" +
        '<p>Try a reflection here. It stays on this page until you reload.</p><label class="writing">Sample entry<textarea maxlength="480" rows="4" autocomplete="off" spellcheck="false"></textarea></label>' +
        '<div class="preview-stat"><span data-words></span><button class="try" data-reset type="button">Restore sample</button></div>';
      const field = sample.querySelector("textarea");
      field.value = journal;
      field.oninput = () => {
        journal = field.value;
        const count = journal.match(/\S+/g)?.length ?? 0;
        sample.querySelector("[data-words]").textContent = count + (count === 1 ? " word" : " words");
      };
      field.oninput();
      sample.querySelector("[data-reset]").onclick = () => {
        field.value = original;
        field.oninput();
        field.focus();
      };
    } else if (tab === "brain") {
      const ideas = ["Force", "Mass", "Acceleration"];
      sample.innerHTML =
        kicker("Second Brain  /  Sample links") +
        "<h2>Newton’s second law</h2><p>Explore the connections in a study note.</p>" +
        '<div class="note-map"><strong>F = m × a</strong><svg viewBox="0 0 300 34" preserveAspectRatio="none" aria-hidden="true"><path d="M150 0V34 M150 8 Q150 15 136 15 H58 Q50 15 50 24 V34 M150 8 Q150 15 164 15 H242 Q250 15 250 24 V34" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><div class="choices">' +
        ideas
          .map(
            (text, i) =>
              '<button data-idea="' + i + '" aria-pressed="' + (i === idea) + '">' + text + "</button>",
          )
          .join("") +
        "</div></div><p data-connection>" +
        [
          "Net force combines all forces acting on the cart.",
          "Mass measures inertia. The cart in the lesson has a mass of 4 kg.",
          "The cart’s velocity increases by 3 m/s each second.",
        ][idea] +
        "</p>" +
        goto("notebook", "View linked note");
      for (const b of sample.querySelectorAll("[data-idea]"))
        b.onclick = () => {
          idea = Number(b.dataset.idea);
          draw(tab);
          sample.querySelector('[data-idea="' + idea + '"]').focus();
        };
    }
  }
  demo.addEventListener("click", (e) => {
    const el = e.target.closest("button");
    if (!el) return;
    const { tab, next, answer: value } = el.dataset;
    if (value) {
      answer = Number(value);
      draw("study");
      sample.querySelector('[data-answer="' + value + '"]').focus();
    }
    if (tab || next) {
      draw(tab || next);
      if (next) tabs.find((t) => t.dataset.tab === next).focus();
    }
  });
  draw(demo.dataset.demo);
  if (sample.childElementCount) {
    demo.querySelector(".window").hidden = false;
    demo.querySelector("[data-still]")?.remove();
  }
}

const chooser = document.querySelector("[data-chooser]");
if (chooser) {
  const edition = chooser.querySelector("#edition"),
    app = chooser.querySelector("#app-choice");
  const open = chooser.querySelector("[data-open]"),
    copied = chooser.querySelector("[data-copied]");
  const requested = new URLSearchParams(location.search).getAll("app");
  const updateLink = () => {
    const item = app.selectedOptions[0];
    open.href = item.dataset.url;
    open.textContent = "Open " + item.textContent;
    chooser.querySelector("[data-realm]").textContent =
      edition.selectedOptions[0].textContent + " · " + new URL(open.href).hostname;
    copied.textContent = "";
  };
  function fill(id) {
    const group = document.getElementById("apps-" + edition.value);
    app.replaceChildren(group.content.cloneNode(true));
    app.value = [...app.options].some((o) => o.value === id) ? id : app.options[0].value;
    updateLink();
  }
  edition.onchange = () => fill(app.value);
  app.onchange = updateLink;
  chooser.querySelector("[data-copy]").onclick = async () => {
    const link = open.href;
    try {
      await navigator.clipboard.writeText(link);
      if (open.href === link) copied.textContent = "App link copied.";
    } catch {
      if (open.href === link) copied.textContent = "Copy this link manually. " + link;
    }
  };
  fill(requested.length === 1 ? requested[0] : "study");
  chooser.querySelector("[data-selector]")?.removeAttribute("hidden");
  chooser.querySelector("[data-static-accounts]")?.remove();
}
