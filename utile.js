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
        return total+pri.price
    },0)
    return quantity
}
