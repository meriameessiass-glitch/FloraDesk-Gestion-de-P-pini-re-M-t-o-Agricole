import { GitDataPlants } from "./fetchs.js";
import { setId , ref , quantit , TotalePrix , regex , filtrage} from "./utile.js";
const formulaire=document.querySelector('#plant-form')
const nom=document.querySelector('#nom')
const category=document.querySelector('#catégories')
const nomcientifique=document.querySelector('#nomsc')
const exposition=document.querySelector('#exp')
const prix=document.querySelector('#prix')
const quantity=document.querySelector('#quant')
const url=document.querySelector('#url')
const reference =document.querySelector('#ref')
const prixtotal =document.querySelector('#prixtotale')
const total =document.querySelector('#quantTotale')
const message =document.querySelector('#messerr')
const recherche =document.querySelector('#Name')
const FiltCategory =document.querySelector('#filtreCategorie')
const Goform=document.querySelector('#Goform')
const cont=document.querySelector('.cont')
const tri=document.querySelector('#trie')
const supOK=document.querySelector('#supOK')
const supNO=document.querySelector('#supNO')
const annuler=document.querySelector('#annuler')
const ajouter=document.querySelector('#ajouter')

Goform.addEventListener('click', ()=>{
    cont.classList.add('bg-green-200')
    setTimeout(() => {
    cont.classList.remove('bg-green-200')
   }, 2000)

})
const tab=await GitDataPlants()
const data=[]
data.push(...tab.plants)
console.log(reference)
function statique(data){
   reference.textContent=ref(data)
   total.textContent=quantit(data)
   prixtotal.textContent=TotalePrix(data)
}
statique(data)

let indexmodifier=null
let idsup
function affichage(data){
    data.forEach((plant,index) => {
        const card=document.createElement('article')
        card.className="grid min-h-[280px] grid-cols-2 grid-rows-[1fr_auto] gap-2 overflow-hidden rounded-2xl bg-white p-3 text-gray-800"

        const divi=document.createElement('div')
        divi.className="col-span-1 row-span-1 min-h-0 overflow-hidden"
        const img=document.createElement('img')
        img.src=plant.image || 'img/istockphoto-1380361370-612x612.jpg'
        img.className="w-full h-full object-cover"
        divi.append(img)

        const divGlob=document.createElement('div')
        divGlob.className=  "col-span-1 row-span-1 flex min-w-0 flex-col gap-1"
        const nam=document.createElement('h3')
        nam.textContent=plant.name
        nam.className="font-['Bricolage_Grotesque'] text-sm font-bold"
        const nomcientifiq=document.createElement('p')
        nomcientifiq.textContent=plant.scientificName
        nomcientifiq.className="text-sm italic text-amber-800"
        const divcat=document.createElement('div')
        const catég=document.createElement('p')
        catég.textContent=plant.category
        catég.className="inline-block rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700"
        divcat.append(catég)
        const div=document.createElement('div')
        div.className="flex flex-wrap gap-2 text-sm font-semibold"
        const exp=document.createElement('p')
        exp.textContent=plant.exposition
        const quant=document.createElement('p')
        quant.textContent=plant.quantity
        div.append(exp,quant)
        const divp=document.createElement('div')
        divp.className="mt-auto pt-2"
        const pri=document.createElement('p')
        pri.className="inline-flex w-fit items-center rounded-full bg-amber-100 px-3 py-1.5 text-sm font-bold text-amber-800 whitespace-nowrap"
        pri.textContent=`${plant.price} MAD`
        divp.append(pri)
        if(plant.quantity<=5){
            const badge=document.createElement('div')
            badge.textContent='Stock critique'
            badge.className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-semibold"
            divGlob.append(nam,nomcientifiq,divcat,div,badge,divp)

        }else{
            divGlob.append(nam,nomcientifiq,divcat,div,divp)
        }
        const divb=document.createElement('div')
        divb.className= "col-span-2 row-span-1 grid grid-cols-2 gap-2"
        const modifier=document.createElement('button')
        modifier.addEventListener('click',()=>{
            ajouter.textContent='Modifier'
             cont.classList.add('bg-green-200')
             setTimeout(() => {
             cont.classList.remove('bg-green-200')
             }, 2000)
            indexmodifier=index
            nom.value=plant.name
            category.value=plant.category
            exposition.value=plant.exposition
            quantity.value=plant.quantity
            prix.value=plant.price
            url.value=plant.image
            nomcientifique.value = plant.scientificName

        })
        modifier.textContent="Modifier"
        modifier.className="h-8 rounded-full bg-amber-500 px-4 text-sm font-bold text-white transition hover:brightness-95"
        const supprimer=document.createElement('button')
        supprimer.addEventListener('click',()=>{
            idsup=plant.id
            const supmodal=document.querySelector("#modalDelete")
            supmodal.classList.remove('hidden')
            supmodal.classList.add('flex')
        })
        supprimer.textContent="Supprimer"
        supprimer.className="h-8 rounded-full bg-red-500 px-4 text-sm font-bold text-white transition hover:brightness-95"
        divb.append(modifier,supprimer)
        card.append(divi,divGlob,divb)
        card.append(divi,divGlob,divb)
        const main=document.querySelector('.main') 
        
        main.append(card)
    });
}
affichage(data)
function filtrerPlantes() {
    const filtre = filtrage(recherche.value, FiltCategory.value, data,tri.value)

    document.querySelector('.main').innerHTML = ''

    affichage(filtre)
}

recherche.addEventListener('input', filtrerPlantes)

FiltCategory.addEventListener('change', filtrerPlantes)
tri.addEventListener('change',filtrerPlantes)

formulaire.addEventListener('submit',(event)=>{
    message.textContent=''
    event.preventDefault()
    if(regex(nom.value,exposition.value,prix.value,quantity.value,nomcientifique.value)!==true){
        message.textContent=regex(nom.value,exposition.value,prix.value,quantity.value,nomcientifique.value)
    }else if(regex(nom.value,exposition.value,prix.value,quantity.value,nomcientifique.value)==true){ 
        message.textContent='' 
        if(indexmodifier!==null){
            data[indexmodifier].name=nom.value
            data[indexmodifier].scientificName=nomcientifique.value
            data[indexmodifier].category=category.value
            data[indexmodifier].exposition=exposition.value
            data[indexmodifier].quantity=Number(quantity.value)
            data[indexmodifier].price=Number(prix.value)
            data[indexmodifier].image=url.value
            console.log(data[indexmodifier])
            ajouter.textContent='Ajouter'
            indexmodifier=null
            statique(data)
            }else{
            const plante ={
                id: setId(data),
                name:nom.value,
                scientificName:nomcientifique.value,
                category:category.value ,
                exposition:exposition.value,
                watering: 'Fréquent',
                quantity: Number(quantity.value),
                price: Number(prix.value),
                image:url.value
            }
            data.push(plante)
            statique(data)
            // localStorage.setItem('joueurs', JSON.stringify(listjoueurs))
        }
            formulaire.reset()
            document.querySelector('.main').innerHTML = ''
            affichage(data)
    }
    }
)
annuler.addEventListener('click',()=>{
    indexmodifier=null
    ajouter.textContent='Ajouter'
    formulaire.reset()
})
const supmodal = document.querySelector("#modalDelete");
supNO.addEventListener('click', () => {
    supmodal.classList.add('hidden')
    supmodal.classList.remove('flex')
    idsup = null;
});

supOK.addEventListener('click', () => {
    const index = data.findIndex(p => p.id === idsup)
    if (index !== -1) {
        data.splice(index, 1)
    }
    statique(data)
    filtrerPlantes()
    supmodal.classList.add('hidden')
    supmodal.classList.remove('flex')
    idsup = null;
});

 