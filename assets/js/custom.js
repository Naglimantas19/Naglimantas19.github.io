const forma = document.getElementById("contactForm");
if (forma) {
forma.addEventListener("submit", function(event) {
  event.preventDefault();

  const duomenys = {
    vardas: document.getElementById("vardas").value,
    pavarde: document.getElementById("pavarde").value,
    email: document.getElementById("email").value,
    telefonas: document.getElementById("telefonas").value,
    adresas: document.getElementById("adresas").value,
    vertinimas1: Number(document.getElementById("vertinimas1").value),
    vertinimas2: Number(document.getElementById("vertinimas2").value),
    vertinimas3: Number(document.getElementById("vertinimas3").value)
  };

  console.log(duomenys);

  const vidurkis = (duomenys.vertinimas1 + duomenys.vertinimas2 + duomenys.vertinimas3) / 3;

  document.getElementById("rezultatas").innerText =
    "Vardas: " + duomenys.vardas + "\n" +
    "Pavardė: " + duomenys.pavarde + "\n" +
    "El. paštas: " + duomenys.email + "\n" +
    "Tel. numeris: " + duomenys.telefonas + "\n" +
    "Adresas: " + duomenys.adresas + "\n" +
    "Dizaino vertinimas: " + duomenys.vertinimas1 + "\n" +
    "Patogumo vertinimas: " + duomenys.vertinimas2 + "\n" +
    "Turinio vertinimas: " + duomenys.vertinimas3 + "\n\n" +
 duomenys.vardas + " " + duomenys.pavarde + ": " + vidurkis.toFixed(2);
});

const mygtukas = forma.querySelector("button");

function tikrintiForma() {
  const laukai = forma.querySelectorAll("input");

  laukai.forEach(function(laukas) {
    laukas.setCustomValidity("");

    if (laukas.value.trim() === "") {
      laukas.setCustomValidity("Privaloma užpildyti lauką");
    } else if (laukas.id === "vardas" || laukas.id === "pavarde") {
      if (!/^\p{L}+$/u.test(laukas.value)) {
        laukas.setCustomValidity("Galima naudoti tik raides");
      }
    } else if (laukas.id === "email" && laukas.validity.typeMismatch) {
      laukas.setCustomValidity("Neteisingas el. pašto formatas");
    } else if (laukas.id === "telefonas") {
    if (laukas.value.length < 14) {
    laukas.setCustomValidity("Per trumpas telefono numeris");
    } else if (!/^\+370 6\d{2} \d{5}$/.test(laukas.value)) {
    laukas.setCustomValidity("Netinkamas telefono numeris");
  }
  } else if (laukas.type === "number") {
      if (Number(laukas.value) < 1 || Number(laukas.value) > 10) {
        laukas.setCustomValidity("Įveskite skaičių nuo 1 iki 10");
      }
    }

    let klaida = laukas.parentElement.querySelector(".klaida");

if (!klaida) {
  klaida = document.createElement("div");
  klaida.className = "klaida";
  klaida.style.color = "#ff5555";
  klaida.style.fontSize = "14px";
  laukas.parentElement.appendChild(klaida);
}

if (!laukas.validity.valid && laukas.value !== "") {
  laukas.style.borderColor = "red";
  klaida.innerText = laukas.validationMessage;
} else {
  laukas.style.borderColor = "";
  klaida.innerText = "";
}
  });

  mygtukas.disabled = !forma.checkValidity();
}

forma.addEventListener("input", tikrintiForma);

tikrintiForma();

const telefonas = document.getElementById("telefonas");

telefonas.addEventListener("input", function() {
  let numeris = telefonas.value.replace(/\D/g, "");

  if (numeris.startsWith("370")) {
    numeris = numeris.slice(3);
  }

  numeris = numeris.slice(0, 8);

  let formatas = "+370";

  if (numeris.length > 0) {
    formatas += " " + numeris.slice(0, 3);
  }

  if (numeris.length > 3) {
    formatas += " " + numeris.slice(3);
  }

  telefonas.value = numeris.length > 0 ? formatas : "";
  tikrintiForma();
});

document.getElementById("isvalyti").addEventListener("click", function() {
  forma.reset();

  forma.querySelectorAll("input").forEach(function(laukas) {
    laukas.value = "";
  });

  document.getElementById("rezultatas").innerText = "";

  tikrintiForma();
});
}
const igudziai = [
  { pavadinimas: "Mašininis mokymasis", busena: "planuojama", xp: 80 },
  { pavadinimas: "Neuroniniai tinklai", busena: "planuojama", xp: 70 },
  { pavadinimas: "Duomenų analizė", busena: "planuojama", xp: 50 },
  { pavadinimas: "Python", busena: "mokomasi", xp: 60 },
  { pavadinimas: "SQL", busena: "mokomasi", xp: 40 },
  { pavadinimas: "C++", busena: "mokomasi", xp: 50 },
  { pavadinimas: "HTML", busena: "atlikta", xp: 30 },
  { pavadinimas: "CSS", busena: "atlikta", xp: 40 }
];

function rodytiIgudzius() {
  document.getElementById("planuojama").innerHTML = "";
  document.getElementById("mokomasi").innerHTML = "";
  document.getElementById("atlikta").innerHTML = "";


  igudziai.forEach(function(igudis) {
    const kortele = document.createElement("div");
    kortele.className = "igudzio-kortele";

    kortele.innerHTML =
      "<h4>" + igudis.pavadinimas + "</h4>" +
      "<p>" + igudis.xp + " XP</p>";

    const pasirinkimas = document.createElement("select");

    pasirinkimas.innerHTML =
      '<option value="planuojama">Planuojama</option>' +
      '<option value="mokomasi">Mokomasi</option>' +
      '<option value="atlikta">Atlikta</option>';

    pasirinkimas.value = igudis.busena;

    pasirinkimas.addEventListener("change", function() {
      igudis.busena = pasirinkimas.value;
      issaugotiBusenas();
      rodytiIgudzius();
    });

    kortele.appendChild(pasirinkimas);

    document.getElementById(igudis.busena).appendChild(kortele);

   
  });

  let bendrasXP = skaiciuotiXP();

let lygis = atnaujintiLygi(bendrasXP);
 atnaujintiIkonele(lygis);
 atnaujintiStatistika();
 atnaujintiProgresa(bendrasXP, lygis);
 atnaujintiPasiekimus(lygis);
}

if (document.getElementById("kompetenciju-modulis")) {
  atkurtiBusenas();
  rodytiIgudzius();
}

function atnaujintiIkonele(lygis) {
  const ikonele = document.getElementById("vartotojo-ikonele");

  if (lygis === 1) {
    ikonele.src = "assets/img/lygis1.svg";
  } else if (lygis === 2) {
    ikonele.src = "assets/img/lygis2.svg";
  } else if (lygis === 3) {
    ikonele.src = "assets/img/lygis3.svg";
  } else {
    ikonele.src = "assets/img/lygis4.svg";
  }
}

function atnaujintiStatistika() {
  let bendrasIgudziu = igudziai.length;
  let atliktiIgudziai = 0;

  igudziai.forEach(function(igudis) {
    if (igudis.busena === "atlikta") {
      atliktiIgudziai++;
    }
  });

  let atlikimoProcentas =
    atliktiIgudziai / bendrasIgudziu * 100;

  document.getElementById("bendras-igudziu").innerText =
    bendrasIgudziu;

  document.getElementById("atlikti-igudziai").innerText =
    atliktiIgudziai;

  document.getElementById("atlikimo-procentas").innerText =
    Math.round(atlikimoProcentas) + "%";
}

function atnaujintiProgresa(bendrasXP, lygis) {
  let progresas;
  let likoXP;

  if (lygis === 1) {
    progresas = bendrasXP / 50 * 100;
    likoXP = 50 - bendrasXP;
  } else if (lygis === 2) {
    progresas = (bendrasXP - 50) / 100 * 100;
    likoXP = 150 - bendrasXP;
  } else if (lygis === 3) {
    progresas = (bendrasXP - 150) / 150 * 100;
    likoXP = 300 - bendrasXP;
  } else {
    progresas = 100;
    likoXP = 0;
  }

  document.getElementById("xp-uzpildymas").style.width =
    progresas + "%";

  document.getElementById("xp-uzpildymas").innerText =
    Math.round(progresas) + "%";

  if (lygis === 4) {
    document.getElementById("xp-informacija").innerText =
      "Pasiektas maksimalus lygis!";
  } else {
    document.getElementById("xp-informacija").innerText =
      "Iki kito lygio liko " + likoXP + " XP";
  }
}

function atnaujintiLygi(bendrasXP) {
  let lygis;
  let rangas;

  if (bendrasXP >= 300) {
    lygis = 4;
    rangas = "Profesionalas";
  } else if (bendrasXP >= 150) {
    lygis = 3;
    rangas = "Specialistas";
  } else if (bendrasXP >= 50) {
    lygis = 2;
    rangas = "Praktikantas";
  } else {
    lygis = 1;
    rangas = "Pradedantysis";
  }

  document.getElementById("lygis").innerText =
    "Lygis: " + lygis;

  document.getElementById("rangas").innerText =
    "Rangas: " + rangas;

  return lygis;
}

function skaiciuotiXP() {
  let bendrasXP = 0;

  igudziai.forEach(function(igudis) {
    if (igudis.busena === "atlikta") {
      bendrasXP += igudis.xp;
    }
  });

  document.getElementById("bendras-xp").innerText =
    "Bendras XP: " + bendrasXP;

  return bendrasXP;
}

function issaugotiBusenas() {
  localStorage.setItem("igudziai", JSON.stringify(igudziai));
}

function atkurtiBusenas() {
  let issaugotiDuomenys = localStorage.getItem("igudziai");

  if (issaugotiDuomenys !== null) {
    let issaugotiIgudziai = JSON.parse(issaugotiDuomenys);

    igudziai.forEach(function(igudis, i) {
      igudis.busena = issaugotiIgudziai[i].busena;
    });
  }
}

function atnaujintiPasiekimus(lygis) {
  let atliktiIgudziai = 0;

  igudziai.forEach(function(igudis) {
    if (igudis.busena === "atlikta") {
      atliktiIgudziai++;
    }
  });

  keistiPasiekima("atradejas", atliktiIgudziai >= 1);
  keistiPasiekima("meistras", atliktiIgudziai >= 4);
  keistiPasiekima("ekspertas", lygis === 4);
}

function keistiPasiekima(id, salyga) {
  const kortele = document.getElementById(id);
  const busena = kortele.querySelector(".pasiekimo-busena");

  if (salyga) {
    kortele.classList.add("atrakinta");
    busena.innerText = "Atrakinta";
  } else {
    kortele.classList.remove("atrakinta");
    busena.innerText = "Neatrakinta";
  }
}