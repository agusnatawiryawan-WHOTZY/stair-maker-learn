const inputAnakTangga = document.getElementById("anakTanggaInput");
const btnMakeTangga = document.getElementById("submitTangga");
const containerTangga = document.querySelector(".container__tanggaJadi");

const arrWarna = {
  Hijau: "rgba(135, 169, 137, 1.0)",
  Ungu: "rgba(216, 191, 216, 1.0)",
  Kuning: "rgba(225, 173, 1, 1.0)",
  Biru: "rgba(0, 0, 128, 1.0)",
  Abu: "rgba(54, 69, 79, 1.0)",
};

inputAnakTangga.addEventListener("input", () => {
  inputAnakTangga.value = inputAnakTangga.value.replace(/[^\d]/g, "");
});

btnMakeTangga.addEventListener("click", () => {
  // toggleContainer.classList.toggle('toggleTanggal')

  const inputWarna = document.querySelector(".warnaTangga:checked");
  if (inputAnakTangga.value == "") {
    alert("Isikan jumlah anak tangga");
    inputAnakTangga.value = "";
    inputWarna.checked = false;
  } else if (!inputWarna) {
    alert("Pilih warna dulu");
    inputAnakTangga.value = "";
  } else if (inputAnakTangga.value <= 0) {
    alert("Inputkan bilangan positif");
  } else {
    containerTangga.innerHTML = "";
    for (let i = 1; i <= inputAnakTangga.value; i++) {
      const flexTangga = document.createElement("div");
      flexTangga.style.display = "flex";
      flexTangga.style.gap = ".5rem";
      for (let j = 1; j <= i; j++) {
        const kotak = document.createElement("div");
        kotak.style.width = "2rem";
        kotak.style.height = "2rem";
        kotak.style.marginBottom = "3px";
        kotak.style.color = "white";
        kotak.style.textAlign = "center";
        kotak.style.backgroundColor = arrWarna[inputWarna.value];
        flexTangga.append(kotak);
      }
      containerTangga.appendChild(flexTangga);
    }
  }
  inputWarna.checked = false;
  inputAnakTangga.value = "";
});


//NAVBAR TOGGLE
const btnHamburger= document.getElementById('hamburgerBtn')
const ikonHamburger= btnHamburger.querySelector('.material-symbols-rounded')
const navbarMobile =document.querySelector('.container__navMobile')
let open= false
btnHamburger.addEventListener('click',()=>{
  navbarMobile.classList.toggle('navMobileAktif')
  if(open == true){
    ikonHamburger.textContent='dehaze'
    open=false
  }
  else{
    ikonHamburger.textContent='close'
    open =true
  }
})