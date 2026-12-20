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

/* 3D coast block for the homepage map. Geometry is built in code.
   The flat SVG map stays as the fallback when WebGL is unavailable
   or when the visitor prefers reduced motion. */
(function(){
  var frame=document.querySelector(".mapframe");
  var canvas=document.getElementById("map3dCanvas");
  if(!frame||!canvas)return;
  var pinEls=Array.prototype.slice.call(frame.querySelectorAll(".pin"));
  var reduce=!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var W=16,D=11.2;
  var started=false,visible=false,renderer=null,scene=null,camera=null,controls=null,anchors=[],raf=null;
  var ANCH=[[2.4,2.4],[0,1.8],[0.1,0.2],[2.8,-0.6],[0.2,-2.2],[0.3,-4.2]];
  function coastX(z){return -0.8-z*0.28+Math.sin(z*0.45)*0.7;}
  function heightAt(x,z){
    var d=x-coastX(z),h;
    if(d<=0)h=-0.55+d*0.12;
    else h=0.22+1.15*(1-Math.exp(-d*0.5));
    h+=0.16*Math.sin(x*1.6+z*2.1)+0.10*Math.sin(x*3.3-z*1.4)+0.05*Math.sin(x*6.1+z*4.7);
    var ex=Math.max(0,1-Math.pow(Math.abs(x)/(W/2),6));
    var ez=Math.max(0,1-Math.pow(Math.abs(z)/(D/2),6));
    return h*Math.min(ex,ez);
  }
  function paint(h,x,z,out,i){
    var c;
    if(h<0.03)c=[0.145,0.42,0.369];
    else if(h<0.55)c=[0.90,0.83,0.61];
    else if(h<1.05)c=[0.74,0.79,0.55];
    else c=[0.50,0.64,0.36];
    var v=0.03*Math.sin(x*12.3)*Math.sin(z*9.7);
    out[i]=c[0]+v;out[i+1]=c[1]+v;out[i+2]=c[2]+v;
  }
  function buildTerrain(THREE){
    var geo=new THREE.PlaneGeometry(W,D,110,76);
    geo.rotateX(-Math.PI/2);
    var pos=geo.attributes.position;
    var colors=new Float32Array(pos.count*3);
    for(var i=0;i<pos.count;i++){
      var x=pos.getX(i),z=pos.getZ(i),h=heightAt(x,z);
      pos.setY(i,h);paint(h,x,z,colors,i*3);
    }
    geo.setAttribute("color",new THREE.BufferAttribute(colors,3));
    geo.computeVertexNormals();
    return new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,metalness:0}));
  }
  function resize(){
    if(!renderer||!camera)return;
    var w=frame.clientWidth,h=frame.clientHeight;
    if(!w||!h)return;
    renderer.setSize(w,h,false);
    camera.aspect=w/h;camera.updateProjectionMatrix();
  }
  function project(){
    var w=frame.clientWidth,h=frame.clientHeight;
    pinEls.forEach(function(p,i){
      var a=anchors[i];if(!a)return;
      var v=a.clone().project(camera);
      if(v.z>1||v.z<-1){p.style.opacity="0";p.style.pointerEvents="none";return;}
      p.style.opacity="";p.style.pointerEvents="";
      p.style.left=((v.x*0.5+0.5)*w)+"px";
      p.style.top=((-v.y*0.5+0.5)*h)+"px";
    });
  }
  function loop(){
    raf=requestAnimationFrame(loop);
    if(!visible||!renderer||!controls)return;
    controls.update();
    renderer.render(scene,camera);
    project();
  }
  function teardown(){
    frame.classList.remove("is-3d");
    pinEls.forEach(function(p){p.style.left="";p.style.top="";p.style.opacity="";p.style.pointerEvents="";});
    if(raf){cancelAnimationFrame(raf);raf=null;}
    if(renderer){try{renderer.dispose();}catch(e){}renderer=null;}
    started=false;
  }
  function setup(THREE,OrbitControls){
    renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true,alpha:true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
    scene=new THREE.Scene();
    camera=new THREE.PerspectiveCamera(42,1.43,0.1,100);
    camera.position.set(-10.5,8.2,9.5);
    scene.add(new THREE.HemisphereLight(0xfff6e6,0x8fa06a,0.95));
    var sun=new THREE.DirectionalLight(0xffffff,1.25);
    sun.position.set(6,10,4);scene.add(sun);
    var grp=new THREE.Group();
    grp.add(buildTerrain(THREE));
    var waterGeo=new THREE.PlaneGeometry(11.6,D+2.6);
    waterGeo.rotateX(-Math.PI/2);
    var water=new THREE.Mesh(waterGeo,new THREE.MeshStandardMaterial({color:0x256b5e,roughness:0.55,metalness:0.05}));
    water.position.set(-3.4,0.03,0);grp.add(water);
    var base=new THREE.Mesh(new THREE.BoxGeometry(W,1.15,D),new THREE.MeshStandardMaterial({color:0xc7ad7d,roughness:1}));
    base.position.y=-0.6;grp.add(base);
    scene.add(grp);
    controls=new OrbitControls(camera,canvas);
    controls.target.set(0.4,0.1,0);
    controls.enablePan=false;controls.enableZoom=false;
    controls.enableDamping=true;controls.dampingFactor=0.08;controls.rotateSpeed=0.55;
    var az=controls.getAzimuthalAngle();
    controls.minAzimuthAngle=az-0.75;controls.maxAzimuthAngle=az+0.75;
    controls.minPolarAngle=0.62;controls.maxPolarAngle=1.28;
    controls.update();
    anchors=ANCH.map(function(a){return new THREE.Vector3(a[0],heightAt(a[0],a[1])+0.12,a[1]);});
    frame.classList.add("is-3d");
    resize();
    loop();
  }
  function init(force){
    if(reduce)return Promise.resolve(false);
    if(started&&!force)return Promise.resolve(true);
    if(force)teardown();
    started=true;
    return import("three").then(function(THREE){
      return import("three/addons/controls/OrbitControls.js").then(function(oc){
        setup(THREE,oc.OrbitControls);return true;
      });
    }).catch(function(){teardown();return false;});
  }
  if("IntersectionObserver" in window){
    var ob=new IntersectionObserver(function(es){
      es.forEach(function(en){
        visible=en.isIntersecting;
        if(en.isIntersecting&&!started)init(false);
      });
    },{rootMargin:"240px"});
    ob.observe(frame);
  }else{visible=true;init(false);}
  if("ResizeObserver" in window){new ResizeObserver(function(){resize();}).observe(frame);}
  window.addEventListener("resize",resize);
  window.JeddahMap3D={init:init,teardown:teardown};
})();

/* Presentation mode: the page sections become full-screen slides.
   Slide order: hero, map, bicycle film, doors, our work, closing. */
(function(){
  var slides=[
    document.getElementById("top"),
    document.getElementById("map"),
    document.getElementById("pFilm"),
    document.getElementById("pDoors"),
    document.getElementById("ourwork"),
    document.getElementById("contact")
  ];
  if(!slides[2]||!slides[3])return;
  var bar=document.querySelector(".presentbar");
  if(!bar)return;
  var thumbs=Array.prototype.slice.call(bar.querySelectorAll(".pbthumb"));
  var btnHome=document.getElementById("pbHome");
  var btnPrev=document.getElementById("pbPrev");
  var btnNext=document.getElementById("pbNext");
  var btnExit=document.getElementById("pbExit");
  var btnFull=document.getElementById("pbFull");
  var rtl=document.documentElement.dir==="rtl";
  var lang=(document.documentElement.lang||"ar").toLowerCase();
  var ar=lang.indexOf("ar")===0;
  var reduceP=!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var idx=0,on=false,savedY=0;
  var doorBtns=Array.prototype.slice.call(document.querySelectorAll(".pdoorbtn"));
  var doorBlocks=Array.prototype.slice.call(document.querySelectorAll(".pdoortextblock"));
  function setDoor(key,scroll){
    doorBtns.forEach(function(x){var act=x.getAttribute("data-pdoor")===key;x.classList.toggle("active",act);x.setAttribute("aria-pressed",act?"true":"false");});
    var blk=null;
    doorBlocks.forEach(function(x){var act=x.getAttribute("data-block")===key;x.classList.toggle("active",act);if(act)blk=x;});
    if(scroll&&blk&&blk.scrollIntoView)blk.scrollIntoView({block:"center",behavior:reduceP?"auto":"smooth"});
    return blk;
  }
  doorBtns.forEach(function(b){
    b.addEventListener("click",function(){setDoor(b.getAttribute("data-pdoor"),true);});
  });
  doorBlocks.forEach(function(x){
    x.addEventListener("click",function(){setDoor(x.getAttribute("data-block"),false);});
  });
  var fvA=document.getElementById("pFilmA"),fvB=document.getElementById("pFilmB");
  var filmReady=false,live=fvA,standby=fvB,wantFilm=false;
  function filmSwap(){
    var from=live,to=standby;standby=from;live=to;
    try{to.currentTime=0;}catch(e){}
    var pr=to.play();if(pr&&pr.catch)pr.catch(function(){});
    to.classList.add("is-live");from.classList.remove("is-live");
    setTimeout(function(){try{from.pause();}catch(e){}},1100);
  }
  function filmStart(){
    if(reduceP||!fvA)return;
    if(!filmReady){
      filmReady=true;
      [fvA,fvB].forEach(function(v){
        if(v.dataset.src)v.src=v.dataset.src;
        v.playbackRate=0.9;
        v.addEventListener("timeupdate",function(){
          if(wantFilm&&v===live&&v.duration&&v.currentTime>v.duration-1.1)filmSwap();
        });
      });
    }
    wantFilm=true;
    var pr=live.play();if(pr&&pr.catch)pr.catch(function(){});
  }
  function filmStop(){
    wantFilm=false;
    [fvA,fvB].forEach(function(v){if(v)try{v.pause();}catch(e){}});
  }
  function show(i){
    idx=Math.max(0,Math.min(slides.length-1,i));
    slides.forEach(function(s,j){s.classList.toggle("p-active",j===idx);});
    thumbs.forEach(function(t,j){t.classList.toggle("active",j===idx);});
    btnPrev.disabled=idx===0;
    btnNext.disabled=idx===slides.length-1;
    if(idx===2)filmStart();else filmStop();
    if(idx===1&&window.JeddahMap3D)window.JeddahMap3D.init(false);
  }
  function open(){
    if(on)return;on=true;
    savedY=window.scrollY||window.pageYOffset||0;
    document.body.classList.add("present-on");
    show(idx);
  }
  function close(){
    if(!on)return;on=false;
    document.body.classList.remove("present-on");
    slides.forEach(function(s){s.classList.remove("p-active");});
    filmStop();
    if(document.fullscreenElement&&document.exitFullscreen){try{document.exitFullscreen();}catch(e){}}
    if(location.hash==="#present")history.replaceState(null,"",location.pathname+location.search);
    window.scrollTo(0,savedY);
  }
  document.querySelectorAll(".presentbtn").forEach(function(b){
    b.addEventListener("click",function(e){
      e.preventDefault();idx=0;open();
      history.replaceState(null,"",location.pathname+location.search+"#present");
    });
  });
  window.addEventListener("hashchange",function(){if(location.hash==="#present")open();});
  if(location.hash==="#present")open();
  thumbs.forEach(function(t){t.addEventListener("click",function(){show(parseInt(t.getAttribute("data-slide"),10)||0);});});
  btnHome.addEventListener("click",function(){show(0);});
  btnPrev.addEventListener("click",function(){show(idx-1);});
  btnNext.addEventListener("click",function(){show(idx+1);});
  btnExit.addEventListener("click",close);
  if(!document.fullscreenEnabled){btnFull.style.display="none";}
  else btnFull.addEventListener("click",function(){
    if(document.fullscreenElement){if(document.exitFullscreen)document.exitFullscreen();}
    else if(document.documentElement.requestFullscreen){var p=document.documentElement.requestFullscreen();if(p&&p.catch)p.catch(function(){});}
  });
  document.addEventListener("keydown",function(e){
    if(!on)return;
    if(e.key==="Escape"){close();return;}
    var fwd=rtl?"ArrowLeft":"ArrowRight",back=rtl?"ArrowRight":"ArrowLeft";
    if(e.key===fwd)show(idx+1);
    else if(e.key===back)show(idx-1);
  });
  var swipeX=null,swipeY=null;
  document.addEventListener("pointerdown",function(e){
    if(!on)return;
    if(e.pointerType!=="touch"&&e.pointerType!=="pen")return;
    if(e.target.closest&&e.target.closest("canvas,.pin,.gbtn,.pdoorbtn,a,button,iframe"))return;
    swipeX=e.clientX;swipeY=e.clientY;
  });
  document.addEventListener("pointerup",function(e){
    if(!on||swipeX===null)return;
    var dx=e.clientX-swipeX,dy=e.clientY-swipeY;swipeX=null;
    if(Math.abs(dx)<48||Math.abs(dy)>Math.abs(dx))return;
    var swipedNext=rtl?dx<0:dx>0;
    if(swipedNext)show(idx+1);else show(idx-1);
  });
  [document.querySelector('.pin[data-g="1"]'),document.querySelector('.gbtn[data-g="1"]')].forEach(function(el){
    if(!el)return;
    el.addEventListener("click",function(){if(on)show(2);});
  });
  window.JeddahPresent={open:open,close:close,show:show,isOn:function(){return on;},index:function(){return idx;}};
})();
