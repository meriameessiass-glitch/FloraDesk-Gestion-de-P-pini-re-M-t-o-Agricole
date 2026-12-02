import { GitDataPlants } from "./fetchs.js";
import { setId , ref , quantit , TotalePrix , regex } from "./utile.js";
const formulaire=document.querySelector('#plant-form')
const category=document.querySelector('#nom')
const nom=document.querySelector('#catégories')
const nomcientifique=document.querySelector('#ghghgj')
const exposition=document.querySelector('#exp')
const prix=document.querySelector('#prix')
const quantity=document.querySelector('#quant')
const url=document.querySelector('#url')
const reference =document.querySelector('#ref')
const prixtotal =document.querySelector('#prixtotale')
const total =document.querySelector('#quantTotale')
const message =document.querySelector('#messerr')
const tab=await GitDataPlants()
const data=[]
data.push(...tab.plants)
console.log(reference)
reference.textContent=ref(data)
total.textContent=quantit(data)
prixtotal.textContent=TotalePrix(data)

let indexmodifier=null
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
        const nom=document.createElement('h3')
        nom.textContent=plant.name
        nom.className="font-['Bricolage_Grotesque'] text-sm font-bold"
        const nomcientifique=document.createElement('p')
        nomcientifique.textContent=plant.scientificName
        nomcientifique.className="text-sm italic text-amber-800"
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
        const prix=document.createElement('p')
        prix.className="inline-flex w-fit items-center rounded-full bg-amber-100 px-3 py-1.5 text-sm font-bold text-amber-800 whitespace-nowrap"
        prix.textContent=`${plant.price} MAD`
        divp.append(prix)
        divGlob.append(nom,nomcientifique,divcat,div,divp)


        const divb=document.createElement('div')
        divb.className= "col-span-2 row-span-1 grid grid-cols-2 gap-2"
        const modifier=document.createElement('button')
        modifier.addEventListener('click',()=>{
            indexmodifier=index
            nom.value=plant.name
            category.value=plant.category
            exposition.value=plant.exposition
            quantity.value=plant.quantity
            prix.value=plant.price
            url.value=plant.image

        })
        modifier.textContent="Modifier"
        modifier.className="h-8 rounded-full bg-amber-500 px-4 text-sm font-bold text-white transition hover:brightness-95"
        const supprimer=document.createElement('button')
        supprimer.textContent="Supprimer"
        supprimer.className="h-8 rounded-full bg-red-500 px-4 text-sm font-bold text-white transition hover:brightness-95"
        divb.append(modifier,supprimer)
        
        card.append(divi,divGlob,divb)
        const main=document.querySelector('.main')
        main.append(card)
    });
}
affichage(data)

formulaire.addEventListener('submit',(event)=>{
    message.textContent=''
    event.preventDefault()
    if(regex(nom.value,exposition.value,prix.value,quantity.value,nomcientifique.value)!==true){
        message.textContent=regex(nom.value,exposition.value,prix.value,quantity.value,nomcientifique.value)
    }else if(regex(nom.value,exposition.value,prix.value,quantity.value,nomcientifique.value)==true){ 
        message.textContent='' 
        if(indexmodifier!==null){

            }else{
            const plante ={
                id: setId(data),
                name:nom.value,
                scientificName: '',
                category:category.value ,
                exposition:exposition.value,
                watering: 'Fréquent',
                quantity: quantity.value,
                price: prix.value,
                image:url.value
            }
            data.push(plante)
            // localStorage.setItem('joueurs', JSON.stringify(listjoueurs))
        }
            formulaire.reset()
            affichage(data)
    }
    }
)
 