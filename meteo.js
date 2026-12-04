import { globale , } from "./fetchs.js";
import { Conseille } from "./utile.js";
const cardmeteo=document.querySelector('#cardmeteo')
const search=document.querySelector('#search')
const ville=document.querySelector('#namville')
const message=document.querySelector('#message')



function affichageMeteo(temperature,wind,precipitation){
    message.textContent=''
    cardmeteo.innerHTML=''
    const article=document.createElement('article')
    article.className="mt-4 flex flex-col items-center gap-4 rounded-2xl bg-green-50 p-4"
    const span=document.createElement('span') 
    span.className="mt-2 font-['Bricolage_Grotesque'] text-4xl font-extrabold sm:text-3xl md:text-4xl xl:text-5xl"
    span.textContent=`${temperature} °C`
    const pV=document.createElement('p')
    pV.textContent=`${wind} Km/h`
    const pluis=document.createElement('p')
    pluis.textContent=`${precipitation} mm`
    const div=document.createElement('div')
    div.className="mt-4 flex flex-col gap-2 items-center gap-4  rounded-2xl bg-yellow-400 p-4"
    const pC=document.createElement('p')
    pC.textContent=Conseille(temperature,precipitation)
    const spanV=document.createElement('span')
    if(wind>40){
        spanV.textContent="+Tuteurer, mettre à l'abri."
    }
    div.append(pC,spanV)
    article.append(span,pV,div)
    cardmeteo.append(article)
}
const regex=/^\p{L}+$/u
search.addEventListener('click',async ()=>{ 
    if(typeof ville.value==='Number' || ville.value.trim()===''||regex.test(ville.value)===false){
        message.className='text-red-400'
        message.textContent='Entrer un nom Valide'
    }else{
        message.className=''
    console.log('ggg')
    const current=await globale(ville.value,message)
    console.log(current)
    affichageMeteo(current.temperature_2m,current.wind_speed_10m,current.precipitation)
}}) 
ville.addEventListener('input',()=>{
    message.className="g"
    cardmeteo.innerHTML=''
    message.textContent=''
})
 

