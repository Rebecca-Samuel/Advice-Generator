const adviceId=document.getElementById("advice-id");
const adviceTxt=document.getElementById("advice-text");
const adviceBtn=document.getElementById("generator-btn");
const url = "https://api.adviceslip.com/advice";

async function getAdvice() {
  try {
    const res = await fetch(`${url}?t=${Date.now()}`);
    if (!res.ok) throw new Error("Failed to fetch");
    const { slip: { id, advice } } = await res.json();
    adviceId.innerText = id;
    adviceTxt.innerText = advice;
  } catch (err) {
    adviceTxt.innerText = "Something went wrong. Please try again.";
  }
}

adviceBtn.addEventListener("click", getAdvice); 
getAdvice();