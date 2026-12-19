(function(){
  var lang=(document.documentElement.lang||"ar").toLowerCase();
  var ar=lang.indexOf("ar")===0;
  var FIELDS=ar
    ? "<b>الفنان وسنة التركيب والخامة:</b> تُستكمل من سجلات الأمانة في ورشة الحصر."
    : "<b>Artist, year of installation and material:</b> to be completed from Amanah records in the inventory workshop.";
  var DATA={
    ar:[
      {name:"مجسم الدراجة",def:"مجسم دراجة عملاق قائم في مدينة جدة، ضمن أعمال الفن العام المنتشرة في المدينة.",img:"/jeddah-city-of-arts/assets/cycle-real.webp",cap:"صورة حديثة لمجسم الدراجة.",badge:""},
      {name:"جدار الخط الكوفي",def:"جدار يحمل زخرفة بالخط الكوفي المربع على الواجهة البحرية للمدينة.",img:"/jeddah-city-of-arts/assets/kufi-real.webp",cap:"صورة حديثة لجدار الخط الكوفي.",badge:""},
      {name:"مجسمات الكورنيش",def:"مجموعة مجسمات عامة على طول طريق الكورنيش المطل على البحر الأحمر.",img:"",cap:"",badge:""},
      {name:"مجسم الميدان",def:"مجسم عام قائم في أحد ميادين مدينة جدة.",img:"",cap:"",badge:""},
      {name:"مجسمات الواجهة البحرية",def:"مجموعة مجسمات عامة على الواجهة البحرية لمدينة جدة.",img:"",cap:"",badge:""},
      {name:"مجسمات شمال الكورنيش",def:"مجموعة مجسمات عامة في الجزء الشمالي من طريق الكورنيش.",img:"",cap:"",badge:""}
    ],
    en:[
      {name:"The Bicycle Sculpture",def:"A giant bicycle sculpture standing in Jeddah, among the public artworks spread across the city.",img:"/jeddah-city-of-arts/assets/cycle-real.webp",cap:"Current photo of the bicycle sculpture.",badge:""},
      {name:"The Kufi Calligraphy Wall",def:"A wall carrying square Kufi calligraphy ornament on the city waterfront.",img:"/jeddah-city-of-arts/assets/kufi-real.webp",cap:"Current photo of the Kufi calligraphy wall.",badge:""},
      {name:"Corniche Sculptures",def:"A group of public sculptures along the Corniche road overlooking the Red Sea.",img:"",cap:"",badge:""},
      {name:"The Roundabout Sculpture",def:"A public sculpture standing in one of Jeddah's roundabouts.",img:"",cap:"",badge:""},
      {name:"Waterfront Sculptures",def:"A group of public sculptures on Jeddah's waterfront.",img:"",cap:"",badge:""},
      {name:"Northern Corniche Sculptures",def:"A group of public sculptures on the northern part of the Corniche road.",img:"",cap:"",badge:""}
    ]
  };
  var groups=ar?DATA.ar:DATA.en;
  var pins=document.querySelectorAll(".pin");
  var btns=document.querySelectorAll(".gbtn");
  var cardNum=document.getElementById("cardNum");
  var cardName=document.getElementById("cardName");
  var cardDef=document.getElementById("cardDef");
  var cardFields=document.getElementById("cardFields");
  var cardFig=document.getElementById("cardFig");
  var cardImg=document.getElementById("cardImg");
  var cardCap=document.getElementById("cardCap");
  var cardBadge=document.getElementById("cardBadge");
  var cardEl=document.getElementById("groupCard");
  function select(i,scroll){
    var g=groups[i]; if(!g)return;
    cardNum.textContent=String(i+1);
    cardName.textContent=g.name;
    cardDef.textContent=g.def;
    cardFields.innerHTML=FIELDS;
    if(g.img){cardImg.src=g.img;cardImg.alt=g.name;cardCap.textContent=g.cap;cardFig.style.display="";cardBadge.style.display=g.badge?"":"none";cardBadge.textContent=g.badge;}
    else{cardFig.style.display="none";}
    pins.forEach(function(p,j){p.classList.toggle("active",j===i);p.setAttribute("aria-pressed",j===i?"true":"false");});
    btns.forEach(function(b,j){b.classList.toggle("active",j===i);b.setAttribute("aria-pressed",j===i?"true":"false");});
    if(scroll&&cardEl){try{cardEl.scrollIntoView({behavior:"smooth",block:"center"});}catch(e){}}
  }
  pins.forEach(function(p,i){p.addEventListener("click",function(){select(i,true);});});
  btns.forEach(function(b,i){b.addEventListener("click",function(){select(i,false);});});
  select(0,false);
})();
