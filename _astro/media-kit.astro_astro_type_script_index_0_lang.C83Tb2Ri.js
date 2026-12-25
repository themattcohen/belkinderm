import{t as c}from"./analytics.BgMRDoCw.js";for(const t of document.querySelectorAll("[data-copy]"))t.addEventListener("click",async()=>{const e=document.getElementById(t.dataset.copy),o=t.nextElementSibling;try{await navigator.clipboard.writeText([...e.children].map(n=>n.textContent.trim()).join(`

`)),o.textContent="Copied.",c("media_bio_copy",{bio_length:t.dataset.bio})}catch{getSelection()?.selectAllChildren(e),o.textContent="The text is selected. Press Ctrl+C or Command+C to copy it."}});
