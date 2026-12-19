(function(){
  var lang=(document.documentElement.lang||"ar").toLowerCase();
  var ar=lang.indexOf("ar")===0;
  var ORDER=["artist","idea","journey","history","location","reality"];
  var DOORS={
    ar:{
      artist:{n:1,t:"الفنان والمصمم",b:"اسم الفنان وتاريخ تنفيذ المجسم لا يظهران في هذه الصفحة قبل توثيقهما. تُستكمل بيانات الفنان وسنة التنفيذ من سجلات الأمانة في ورشة الحصر. تشير هذه العلامة إلى مقود المجسم كما يظهر في الصورة الحقيقية."},
      idea:{n:2,t:"الفكرة والإلهام",b:"الفكرة التي قام عليها المجسم تُستكمل من سجلات الأمانة في ورشة الحصر. ما يظهر في الصورة الحقيقية هو هيكل دراجة ضخم بأنابيب وعجلتين معدنيتين. تشير هذه العلامة إلى الأنبوب العلوي للإطار."},
      journey:{n:3,t:"رحلة الإنشاء",b:"رحلة المجسم من التصميم والتنفيذ إلى التركيب في موقعه تُستكمل من سجلات الأمانة في ورشة الحصر. تشير هذه العلامة إلى صحن السلسلة ونقطة الدواسات في وسط الهيكل."},
      history:{n:4,t:"التاريخ والذاكرة",b:"تاريخ المجسّم وذاكرته في المدينة يُستكملان من سجلات الأمانة في ورشة الحصر. تشير هذه العلامة إلى الشبك الخلفي فوق العجلة الخلفية، وهو جزء ثابت من الهيكل في الصورة الحقيقية."},
      location:{n:5,t:"الموقع والمكان",b:"المجسم قائم على كورنيش جدة. الموقع الدقيق المعتمد يُثبت مع الأمانة في ورشة الحصر. تشير هذه العلامة إلى مقدمة قاعدة المجسم."},
      reality:{n:6,t:"المجسّم في الواقع",b:"فيلم المجسم في موقعه جزء من هذه الصفحة، ويُنتج بعد اعتماد النطاق وتصاريح التصوير. تشير هذه العلامة إلى محور العجلة الأمامية.",link:"#video",linkt:"الانتقال إلى قسم الفيديو أسفل الصفحة"}
    },
    en:{
      artist:{n:1,t:"The artist and designer",b:"The artist's name and the date this sculpture was made do not appear on this page until they are documented. The artist and year of making will be completed from Municipality records in the inventory workshop. This marker points to the handlebar of the sculpture as it appears in the real photo."},
      idea:{n:2,t:"The idea and inspiration",b:"The idea behind the sculpture will be completed from Municipality records in the inventory workshop. What the real photo shows is a giant bicycle frame made of metal tubes and two wheels. This marker points to the top tube of the frame."},
      journey:{n:3,t:"The making journey",b:"The journey of this sculpture, from design and making to installation at its site, will be completed from Municipality records in the inventory workshop. This marker points to the chainring and pedal point in the middle of the frame."},
      history:{n:4,t:"History and memory",b:"The history of the sculpture and its place in the memory of the city will be completed from Municipality records in the inventory workshop. This marker points to the rear rack above the back wheel, a fixed part of the frame in the real photo."},
      location:{n:5,t:"Location",b:"The sculpture stands on the Jeddah Corniche. The exact approved location will be recorded with the Municipality in the inventory workshop. This marker points to the front of the sculpture base."},
      reality:{n:6,t:"The sculpture in reality",b:"The film of the sculpture at its site belongs to this page, and will be produced after the scope is approved and filming permits are issued. This marker points to the front wheel hub.",link:"#video",linkt:"Go to the video section below"}
    }
  };
  var doors=ar?DOORS.ar:DOORS.en;
  var doorNum=document.getElementById("doorNum");
  var doorTitle=document.getElementById("doorTitle");
  var doorBody=document.getElementById("doorBody");
  var doorExtra=document.getElementById("doorExtra");
  var panel=document.getElementById("doorPanel");
  function openDoor(key,scrollPanel){
    var d=doors[key]; if(!d)return;
    doorNum.textContent=String(d.n);
    doorTitle.textContent=d.t;
    doorBody.textContent=d.b;
    doorExtra.innerHTML=d.link?'<a class="doorlink" href="'+d.link+'">'+d.linkt+'</a>':"";
    document.querySelectorAll("[data-door]").forEach(function(el){
      var on=el.getAttribute("data-door")===key;
      el.classList.toggle("active",on);
      if(el.classList.contains("doorbtn"))el.setAttribute("aria-pressed",on?"true":"false");
    });
    if(panel)panel.classList.add("show");
    var st=document.getElementById("stage");
    if(st)st.classList.add("panel-open");
    panelOpen=true;
  }
  var doorClose=document.getElementById("doorClose");
  if(doorClose)doorClose.addEventListener("click",function(){
    if(panel)panel.classList.remove("show");
    var st2=document.getElementById("stage");
    if(st2)st2.classList.remove("panel-open");
    panelOpen=false;
  });
  document.querySelectorAll("[data-door]").forEach(function(el){
    el.addEventListener("click",function(){openDoor(el.getAttribute("data-door"),el.classList.contains("hotspot"));});
  });

  /* hero film: the two approved clips looped with a one-second cross-dissolve.
     The film keeps playing behind the glass info panel while a door is open. */
  var stageEl=document.getElementById("stage");
  var filmA=document.getElementById("filmA");
  var filmB=document.getElementById("filmB");
  var modeBtn=document.getElementById("modeToggle");
  var reducedMotion=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var filmLive=null,filmSwapping=false;
  function filmSetRate(v){try{v.playbackRate=0.9;}catch(e){}}
  function filmPause(){[filmA,filmB].forEach(function(v){if(v){try{v.pause();}catch(e){}}});}
  function filmResume(){
    if(!filmLive||reducedMotion)return;
    var st=document.getElementById("stage");
    if(st&&st.classList.contains("mode-3d"))return;
    try{var p=filmLive.play();if(p&&p.catch)p.catch(function(){});}catch(e){}
  }
  function filmSwap(from,to){
    if(filmSwapping)return; filmSwapping=true;
    to.classList.add("is-live"); from.classList.remove("is-live");
    setTimeout(function(){
      try{from.pause();from.currentTime=0;}catch(e){}
      filmLive=to; filmSwapping=false;
    },1150);
  }
  function filmStartNext(from,to){
    if(!to.getAttribute("src")&&to.dataset.src)to.src=to.dataset.src;
    to.dataset.ready="1";
    filmSetRate(to);
    try{to.currentTime=0;}catch(e){}
    try{var p=to.play();if(p&&p.catch)p.catch(function(){});}catch(e){}
    filmSwap(from,to);
  }
  function filmWatch(v,other){
    v.addEventListener("timeupdate",function(){
      if(filmSwapping||v!==filmLive)return;
      var st=document.getElementById("stage");
      if(st&&st.classList.contains("mode-3d"))return;
      if(!v.duration||v.duration-v.currentTime>1.1)return;
      filmStartNext(v,other);
    });
    v.addEventListener("ended",function(){
      if(v!==filmLive||filmSwapping)return;
      var st=document.getElementById("stage");
      if(st&&st.classList.contains("mode-3d"))return;
      filmStartNext(v,other);
    });
  }
  if(filmA&&filmB){
    filmLive=filmA;
    filmSetRate(filmA);
    filmWatch(filmA,filmB); filmWatch(filmB,filmA);
    if(reducedMotion){filmA.classList.remove("is-live");}
    else{try{var p0=filmA.play();if(p0&&p0.catch)p0.catch(function(){});}catch(e){}}
  }
  if(modeBtn&&stageEl){
    modeBtn.addEventListener("click",function(){
      var to3d=!stageEl.classList.contains("mode-3d");
      stageEl.classList.toggle("mode-3d",to3d);
      modeBtn.setAttribute("aria-pressed",to3d?"true":"false");
      modeBtn.textContent=to3d?(ar?"عودة للفيلم":"Back to the film"):(ar?"دوّر المجسّم بنفسك":"Rotate the sculpture yourself");
      if(to3d){filmPause();initViewer();}
      else{filmResume();}
    });
  }

  var panelOpen=false;
  var envCars=[];
  var prevNow=0;
  var box=document.getElementById("viewerBox");
  var poster=document.getElementById("viewerPoster");
  var loadMsg=document.getElementById("viewerLoad");
  if(!box)return;
  var COORDS={
    artist:[2.70,3.12,-0.12],
    idea:[1.935,2.47,-0.28],
    journey:[1.55,1.00,-0.34],
    history:[-0.32,2.36,-0.12],
    location:[4.35,0.32,-0.57],
    reality:[3.55,1.67,-0.34]
  };
  var hotspots={};
  document.querySelectorAll(".hotspot").forEach(function(el){hotspots[el.getAttribute("data-door")]=el;});

  function failMsg(){
    if(loadMsg)loadMsg.textContent=ar?"تعذر تحميل العارض ثلاثي الأبعاد الآن. الصورة الحقيقية للمجسم ظاهرة أعلاه، وأبواب القصة تعمل أدناه.":"The 3D viewer could not be loaded now. The real photo of the sculpture is shown above, and the story doors below still work.";
  }

  var viewerStarted=false;
  function initViewer(){
    if(viewerStarted)return;
    viewerStarted=true;
    import("three").then(function(THREE){
    return Promise.all([
      import("three/addons/controls/OrbitControls.js"),
      import("three/addons/loaders/GLTFLoader.js"),
      import("three/addons/environments/RoomEnvironment.js")
    ]).then(function(mods){
      var OrbitControls=mods[0].OrbitControls, GLTFLoader=mods[1].GLTFLoader, RoomEnvironment=mods[2].RoomEnvironment;
      var renderer=new THREE.WebGLRenderer({antialias:true});
      renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
      renderer.shadowMap.enabled=true;
      renderer.shadowMap.type=THREE.PCFSoftShadowMap;
      renderer.toneMapping=THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure=1.0;
      box.insertBefore(renderer.domElement,box.firstChild);
      var scene=new THREE.Scene();

      var grad=document.createElement("canvas");
      grad.width=16; grad.height=512;
      var gctx=grad.getContext("2d");
      var lg=gctx.createLinearGradient(0,0,0,512);
      lg.addColorStop(0,"#7fb2cf");
      lg.addColorStop(0.45,"#b4ced4");
      lg.addColorStop(0.72,"#efdcb2");
      lg.addColorStop(1,"#dfc48e");
      gctx.fillStyle=lg;
      gctx.fillRect(0,0,16,512);
      var bgTex=new THREE.CanvasTexture(grad);
      bgTex.colorSpace=THREE.SRGBColorSpace;
      scene.background=bgTex;

      var pmrem=new THREE.PMREMGenerator(renderer);
      scene.environment=pmrem.fromScene(new RoomEnvironment(),0.04).texture;

      var camera=new THREE.PerspectiveCamera(40,1.6,0.05,300);
      var controls=new OrbitControls(camera,renderer.domElement);
      controls.enableDamping=true;
      controls.dampingFactor=0.08;
      controls.enablePan=false;

      scene.add(new THREE.HemisphereLight(0xcfe0e8,0xe2d2ae,0.42));

      envCars=[];
      new GLTFLoader().load("/jeddah-city-of-arts/assets/jeddah_cycle_environment.glb",function(gltf){
        var env=gltf.scene;
        var drop={"plaza_ground":1,"sea_surface":1,"sea_edge_strip":1};
        var toCut=[];
        env.traverse(function(o){
          if(o.isMesh&&drop[o.name])toCut.push(o);
          if(o.isMesh){
            o.receiveShadow=true;
            var mats=Array.isArray(o.material)?o.material:[o.material];
            mats.forEach(function(m){if(m&&"envMapIntensity" in m)m.envMapIntensity=0.5;});
          }
        });
        toCut.forEach(function(o){if(o.parent)o.removeFromParent();});
        scene.add(env);
        var dirs={car_1:1,car_2:-1,car_3:1,car_4:-1,car_5:-1};
        ["car_1","car_2","car_3","car_4","car_5"].forEach(function(n){
          var node=env.getObjectByName(n);
          if(!node)return;
          var wp=new THREE.Vector3();
          node.getWorldPosition(wp);
          var cb=new THREE.Box3().setFromObject(node);
          var len=cb.max.x-cb.min.x;
          if(!(len>0.1))len=4;
          var half=len/2+0.6;
          var span=95-(half*2);
          envCars.push({node:node,dir:dirs[n],lo:-47.5+half,hi:47.5-half,span:span});
          node.userData.envCar=true;
        });
      },undefined,function(){failMsg();});

      new GLTFLoader().load("/jeddah-city-of-arts/assets/jeddah_cycle_sculpture.glb",function(gltf){
        var model=gltf.scene;
        model.traverse(function(o){
          if(o.isMesh){
            o.castShadow=true;o.receiveShadow=true;
            var mats=Array.isArray(o.material)?o.material:[o.material];
            mats.forEach(function(m){if(m&&"envMapIntensity" in m)m.envMapIntensity=0.68;});
          }
        });
        scene.add(model);
        ORDER.forEach(function(k){
          var node=model.getObjectByName("door_"+k);
          if(node){
            var p=new THREE.Vector3();
            node.getWorldPosition(p);
            COORDS[k]=[p.x,p.y,p.z-0.12];
          }
        });
        var bbox=new THREE.Box3().setFromObject(model);
        var center=bbox.getCenter(new THREE.Vector3());
        var size=bbox.getSize(new THREE.Vector3());
        var maxDim=Math.max(size.x,size.y,size.z);
        var dist=maxDim*1.5;
        var aspect0=(box.clientWidth||1)/Math.max(1,(box.clientHeight||1));
        if(aspect0<1.35)dist*=Math.min(2.2,1.35/aspect0);

        scene.fog=new THREE.Fog(0xd3e0d8,dist*2.0,dist*7.5);

        var sun=new THREE.DirectionalLight(0xffd9a0,3.1);
        sun.position.set(center.x-maxDim*1.5,center.y+maxDim*0.68,center.z-maxDim*1.25);
        sun.castShadow=true;
        sun.shadow.mapSize.set(2048,2048);
        sun.shadow.camera.left=-maxDim*1.3;
        sun.shadow.camera.right=maxDim*1.3;
        sun.shadow.camera.top=maxDim*1.3;
        sun.shadow.camera.bottom=-maxDim*1.3;
        sun.shadow.camera.near=0.5;
        sun.shadow.camera.far=maxDim*8;
        sun.shadow.bias=-0.0004;
        sun.target.position.copy(center);
        scene.add(sun);
        scene.add(sun.target);

        var rim=new THREE.DirectionalLight(0xd6ecff,1.5);
        rim.position.set(center.x+maxDim*1.3,center.y+maxDim*0.85,center.z+maxDim*1.5);
        rim.target.position.copy(center);
        scene.add(rim);
        scene.add(rim.target);

        // Ground and sea now come from the environment model; the sky
        // gradient, lights and fog above stay as they are.
        var homeDir=new THREE.Vector3(-0.12,0.22,-1.0).normalize();
        var homePos=center.clone().add(homeDir.clone().multiplyScalar(dist));
        var startPos=center.clone().add(homeDir.clone().multiplyScalar(dist*1.7));
        startPos.y+=dist*0.2;
        camera.position.copy(startPos);
        controls.target.copy(center);
        controls.minDistance=dist*0.4;
        controls.maxDistance=dist*3.2;
        controls.maxPolarAngle=Math.PI*0.55;
        controls.enabled=false;
        controls.autoRotate=false;
        controls.autoRotateSpeed=0.55;

        ORDER.forEach(function(k){hotspots[k].style.display="flex";});
        if(poster)poster.style.display="none";
        if(loadMsg)loadMsg.style.display="none";

        var introStart=performance.now();
        var introDur=1900;
        var introDone=false;
        var rotateWanted=true;
        function finishIntro(){
          if(introDone)return;
          introDone=true;
          camera.position.copy(homePos);
          controls.target.copy(center);
          controls.enabled=true;
          rotateWanted=true;
          controls.autoRotate=true;
          controls.update();
        }
        renderer.domElement.addEventListener("pointerdown",function(){finishIntro();});
        controls.addEventListener("start",function(){rotateWanted=false;controls.autoRotate=false;});

        var raycaster=new THREE.Raycaster();
        var v=new THREE.Vector3();
        var resetBtn=document.getElementById("resetView");
        if(resetBtn)resetBtn.addEventListener("click",function(){
          finishIntro();
          camera.position.copy(homePos);
          controls.target.copy(center);
          rotateWanted=true;
          controls.autoRotate=!panelOpen;
          controls.update();
        });

        function resize(){
          var w=box.clientWidth,h=box.clientHeight;
          if(!w||!h)return;
          renderer.setSize(w,h,false);
          camera.aspect=w/h;
          camera.updateProjectionMatrix();
        }
        resize();
        window.addEventListener("resize",resize);

        // The info screen now sits beside the viewer frame instead of
        // overlaying it, so the 3D image stays centered with no offset.
        var viewOff=0;
        function viewOffsetTarget(){
          return 0;
        }

        function animate(now){
          requestAnimationFrame(animate);
          var dtNow=prevNow?Math.min(0.1,(now-prevNow)/1000):0;
          prevNow=now||0;
          if(dtNow>0&&envCars.length&&!panelOpen){
            for(var ci=0;ci<envCars.length;ci++){
              var car=envCars[ci];
              car.node.position.x+=car.dir*7.5*dtNow;
              if(car.node.position.x>car.hi)car.node.position.x-=car.span;
              else if(car.node.position.x<car.lo)car.node.position.x+=car.span;
            }
          }
          if(!introDone){
            var t=Math.min(1,((now||0)-introStart)/introDur);
            var e=1-Math.pow(1-t,3);
            camera.position.lerpVectors(startPos,homePos,e);
            camera.lookAt(center);
            if(t>=1)finishIntro();
          }else{
            // While a door panel is open the sculpture holds still beside it
            // instead of drifting behind the panel; rotation resumes on close.
            controls.autoRotate=rotateWanted&&!panelOpen;
            controls.update();
          }
          var w=box.clientWidth,h=box.clientHeight;
          var voT=viewOffsetTarget();
          viewOff+=(voT-viewOff)*0.08;
          if(Math.abs(voT-viewOff)<0.0005)viewOff=voT;
          camera.setViewOffset(w,h,viewOff*w*0.5,0,w,h);
          ORDER.forEach(function(k){
            var el=hotspots[k];
            var c=COORDS[k];
            v.set(c[0],c[1],c[2]);
            var distToHotspot=camera.position.distanceTo(v);
            v.project(camera);
            if(v.z>1||v.x<-1.05||v.x>1.05||v.y<-1.05||v.y>1.05){
              el.style.display="none";
              return;
            }
            el.style.display="flex";
            el.style.left=((v.x*0.5+0.5)*w)+"px";
            el.style.top=((-v.y*0.5+0.5)*h)+"px";
            var wp=new THREE.Vector3(c[0],c[1],c[2]);
            var dirv=wp.clone().sub(camera.position).normalize();
            raycaster.set(camera.position,dirv);
            var hits=raycaster.intersectObject(model,true);
            var occluded=false;
            if(hits.length&&hits[0].distance<distToHotspot-0.28)occluded=true;
            el.classList.toggle("occluded",occluded);
          });
          renderer.render(scene,camera);
        }
        requestAnimationFrame(animate);
      },undefined,function(){failMsg();});
    });
    }).catch(function(){failMsg();});
  }

  /* real-photo lightbox: tap to open, tap the photo to zoom in and pan */
  var lb=document.getElementById("lightbox");
  if(lb){
    var lbImg=document.getElementById("lbImg"), lbCap=document.getElementById("lbCap"),
        lbFrame=document.getElementById("lbFrame"), lbClose=document.getElementById("lbClose");
    function lbOpen(btn){
      lbImg.src=btn.getAttribute("data-full");
      lbImg.alt=btn.getAttribute("data-cap")||"";
      lbCap.textContent=btn.getAttribute("data-cap")||"";
      lbFrame.classList.remove("zoomed"); lbFrame.scrollTop=0; lbFrame.scrollLeft=0;
      lb.hidden=false;
      document.body.style.overflow="hidden";
      if(lbClose)lbClose.focus();
    }
    function lbShut(){ lb.hidden=true; document.body.style.overflow=""; }
    document.querySelectorAll(".phothumb").forEach(function(b){
      b.addEventListener("click",function(){lbOpen(b);});
    });
    if(lbFrame)lbFrame.addEventListener("click",function(){lbFrame.classList.toggle("zoomed");});
    if(lbClose)lbClose.addEventListener("click",lbShut);
    lb.addEventListener("click",function(e){ if(e.target===lb)lbShut(); });
    document.addEventListener("keydown",function(e){ if(e.key==="Escape"&&!lb.hidden)lbShut(); });
  }
})();
