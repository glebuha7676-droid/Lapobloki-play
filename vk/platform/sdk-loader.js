window.MurmPlatformSdkLoaded=new Promise(function(done){
  var script=document.createElement("script"); script.async=true;
  script.onload=function(){done(true);}; script.onerror=function(){done(false);};
  script.src="vendor/vk-bridge.js"; document.head.appendChild(script);
});
