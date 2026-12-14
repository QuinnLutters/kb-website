export const STORAGE_KEY = "my-library";

// Puts the saved settings on <html> before the first paint, and sends a first visit to the onboarding.
export const settingsScript = `try{
var s=JSON.parse(localStorage.getItem("${STORAGE_KEY}")||"{}"),d=document.documentElement.dataset;
if(s.textSize)d.text=s.textSize;
if(s.underline)d.underline="";
if(typeof s.lessMotion==="boolean")d.motion=s.lessMotion?"less":"full";
if(location.pathname==="/"&&!s.onboarded)location.replace("/welcome");
}catch(e){}`;
