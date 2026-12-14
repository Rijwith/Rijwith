const projects=[
 ['Stillroom','React · NLP','Explore six emotion scores without sending your text to a server. The classifier achieved 87.55% accuracy on 2,000 held-out examples.','reflection','AI-Powered_Mental_Health_Risk_and_Support-Assistant'],
 ['SU Chatbot','Search · JavaScript','Ask a campus question and trace the answer to its source in a 301-question archive. Try “How do I apply?” to see synonym matching.','college-faq','LLM_assignmnet-1'],
 ['Dispatch','Regression · Python','Compare the same food order across four traffic levels. A 38-feature regression estimates delivery time as you adjust the inputs.','delivery','Food_Delivery_Predictor']
]
for(const [i,[title,tools,desc,slug,repo]] of projects.entries()){
 const live='https://rijwith-'+slug+'.onrender.com'
 document.querySelector('.cards').insertAdjacentHTML('beforeend',`<article><a class="preview" href="${live}" aria-label="Open ${title}"><img src="${i}.jpg" width="1080" height="785" alt="${title} demo"></a><div class="eyebrow">0${i+2}　 /　 ${tools}</div><h3>${title}</h3><p>${desc}</p><div class="links"><a href="${live}">Live demo ↗</a><a href="https://github.com/Rijwith/${repo}">GitHub ↗</a></div></article>`)
}
document.querySelector('#copy').onclick=async function(){
 try{await navigator.clipboard.writeText('rijwith0417@gmail.com');this.textContent='Copied ✓'}
 catch{const r=document.createRange();r.selectNodeContents(document.querySelector('.mail'));getSelection().removeAllRanges();getSelection().addRange(r);this.textContent='Email selected'}
 setTimeout(()=>this.textContent='Copy email',2200)
}
