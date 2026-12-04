export function regex(nam,exp,prix,quant,scientificName){
    const regexprix=/^\d+([.,]\d{1,2})?$/;
    const regexnom= /^[a-zA-ZÀ-ÿ\s-]+$/
    const regexcuantité= /^[1-9][0-9]*$|^0$/
    const regexexpo=/^[a-zA-ZÀ-ÿ\s-]+$/
    if(!regexnom.test(nam.trim()) || nam===''){
        return "le nom que vous entrez est invalide"
    }else if(!scientificName.trim()||!regexnom.test(scientificName.trim())){
        return "le nom scientifique que vous entrez est invalide"
    }else if(!exp.trim()||!regexexpo.test(exp.trim())){
        return "l'exposition que vous entrez est invalide"
    }else if(!prix.trim()||!regexprix.test(prix.trim())){
        return "le prix que vous entrez est invalide"
    }else if(!quant.trim()||!regexcuantité.test(quant.trim())){
        return "la quntité  que vous entrez est invalide"
    }else{
        return true
    }   
}
export function setId(data){
    if(data.length<=8 ){
        return `plt-00${data.length}`
    }else if(data.length<=98){
        return `plt-0${data.length}`
    }else {
        return `plt-${data.length+1}`
    }
}
export function ref(data){
    const reference=data.filter((plante)=>plante.quantity!==0)
    return reference.length
}
export function quantit(data){
    const quantity=data.reduce((total,quat)=>{
        return total+quat.quantity
    },0)
    return quantity
}
export function TotalePrix(data){
    const quantity=data.reduce((total,pri)=>{
        return total+pri.price*pri.quantity
    },0)
    return quantity
} 
export function sorPl(value,data){
    const tabsort=[...data]
    switch(value){
        case "A-Z":
            return tabsort.sort((a,b)=>a.name.localeCompare(b.name))
        case "Z-A":
            return tabsort.sort((a,b)=>b.name.localeCompare(a.name))
        case "prixcroissante":
            return tabsort.sort((a,b)=>a.price-b.price)
        case "prix décroissante":
            return tabsort.sort((a,b)=>b.price-a.price)
        case "quantité":
            return tabsort.sort((a,b)=>a.quantity-b.quantity)
           
    }
}
export function filtrage(Name,Category,data,value){
    let filtrer
    if(!Name.trim() && Category !=='tous' ){
        filtrer=data.filter((p)=>p.category.includes(Category) )
        return sorPl(value,filtrer)
    }else if(Category==='tous' && Name.trim()){
        filtrer=data.filter((p)=>p.name.trim().toLowerCase().includes(Name.trim().toLowerCase()))
        return sorPl(value,filtrer)
    }else if(Category !=='tous' && Name.trim()){
        filtrer=data.filter((p)=>p.name.trim().toLowerCase().includes(Name.trim().toLowerCase()) && p.category.includes(Category))  
        return sorPl(value,filtrer)
    }else{
        return sorPl(value,data)
    }
}
export function Conseille(temperature,precipitation){
    if (precipitation > 0) {
    return "+Des précipitations sont enregistrées actuellement. Vérifiez l'humidité du sol avant d'arroser.";
  }

  if (temperature >= 35 ) {
    return "+Temps chaud : surveillez l'humidité du sol. Si nécessaire, privilégiez un arrosage tôt le matin ou en soirée.";
  }if(temperature<=10){
    return "+Réduire l'arrosage, surveiller"
  }if(temperature<=2){
    return "+Protéger les plantes fragiles."
  }
  return "+Aucune précipitation enregistrée actuellement sur la température et la précipitation. Vérifiez l'humidité du sol avant d'arroser.";
}


