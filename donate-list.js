/* Donation choices on donate.html.
   Survey entries come from evidence-data.js (the survey report).
   To add a requested entry, add one line to ADDED. Never write a student's name or anything that identifies a student.
   who: "student", "school" or "organisation". gift: "pads" and/or "machine". Text is ["English", "Hindi"]. */
(() => {
  const ADDED = [
    { who: "student", gift: ["pads"], name: ["A class 9 girl", "कक्षा 9 की एक छात्रा"], sample: true },
    { who: "organisation", gift: ["pads", "machine"], name: ["Sample women's hostel", "नमूना महिला छात्रावास"], sample: true }
  ];

  const box = document.getElementById("needs");
  const report = window.EVIDENCE;
  if (!box) return;
  const list = [];
  if (report) {
    const place = report.report.place;
    const pct = label => (report.girls.find(g => g[0][0] === label) || [])[1];
    const broken = pct("Machine or incinerator not working");
    const costly = pct("Buying pads is sometimes or very difficult");
    if (broken) list.push({ who: "school", gift: ["machine"], name: place, sample: report.sample,
      note: [broken + "% reported a machine or incinerator not working", broken + "% ने मशीन या इंसिनरेटर खराब बताया"], survey: true });
    if (costly) list.push({ who: "student", gift: ["pads"], name: ["Girls at the surveyed school", "सर्वे वाले स्कूल की छात्राएँ"], sample: report.sample,
      note: [costly + "% find buying pads sometimes or very difficult", costly + "% को पैड ख़रीदना कभी या बहुत मुश्किल"], survey: true });
  }
  list.push(...ADDED);

  const span = (lang, text) => {
    const s = document.createElement("span");
    s.lang = lang;
    s.textContent = text;
    return s;
  };
  const both = (parent, pair) => parent.append(span("en", pair[0]), span("hi", pair[1]));

  function draw() {
    const form = box.closest("form");
    const gift = form.querySelector("[name=gift]:checked").value;
    const who = form.querySelector("[name=who]:checked").value;
    box.textContent = "";
    form.querySelector("[role=status]").textContent = "";
    const shown = list.filter(n => n.gift.includes(gift) && (who === "all" || n.who === who));
    shown.forEach(n => {
      const row = document.createElement("label");
      row.style.cssText = "display:flex;gap:.7rem;align-items:flex-start;padding:.75rem .9rem;margin-bottom:.5rem;border:1px solid var(--line);border-radius:var(--radius-sm);cursor:pointer";
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "need";
      radio.required = true;
      radio.style.marginTop = ".35rem";
      const text = document.createElement("span");
      const title = document.createElement("strong");
      both(title, n.name);
      const info = document.createElement("small");
      info.style.cssText = "display:block;color:var(--muted)";
      both(info, n.survey ? ["From the survey report: " + n.note[0], "सर्वे रिपोर्ट से: " + n.note[1]] : ["Added on request", "अनुरोध पर जोड़ा गया"]);
      text.append(title);
      if (n.sample) {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.style.marginLeft = ".5rem";
        both(tag, ["Sample", "नमूना"]);
        text.append(tag);
      }
      text.append(info);
      row.append(radio, text);
      box.append(row);
    });
    if (!shown.length) {
      const none = document.createElement("p");
      both(none, ["No one is on this list yet.", "इस सूची में अभी कोई नहीं है।"]);
      box.append(none);
    }
    form.querySelector("button[type=submit]").disabled = !shown.length;
  }

  box.closest("form").addEventListener("change", e => { if (e.target.name === "gift" || e.target.name === "who") draw(); });
  draw();
})();
