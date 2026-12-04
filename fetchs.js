export async function GitDataPlants(){
    const reponse= await fetch("plantes.json")
    const data=await reponse.json()
    console.log(data)
    return data
} 
export async function fetche(url){
  const response=await fetch(url)
  if(!response.ok){
    throw new Error(`HTTP:${response.status}`)
  }else{
    return await response.json()
  }
}

export async function GetCordonnerVille(ville){
   const url = `https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&language=fr&countryCode=MA`;

  const data = await fetche(url)
  console.log(data)
  if (!data.results || data.results.length === 0) {
    throw new Error("CITY_NOT_FOUND")
  }
 
  return data.results[0];
  
}
export async function GetMeteo(lat,lon){
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,precipitation&timezone=auto`;
  const data = await fetche(url)
  if (!data.current) {
    throw new Error("NO_WEATHER_DATA")
  }
  return data.current
}
export async function globale(ville,message,er){
  try{
    message.textContent='Chargement en cours...'
    const cord=await GetCordonnerVille(ville)
    const current=await GetMeteo(cord.latitude,cord.longitude)
    console.log(current)
    return current
  }catch(e){
    console.error(e)
    message.className="bg-red-500/10 border p-3 rounded-xl"
     if (e.message === "CITY_NOT_FOUND") {
      message.textContent = "Ville introuvable. Vérifiez l'orthographe."

    } else if (e.message==="HTTP") {
      
      message.textContent =
        "Erreur du serveur météo. Réessayez plus tard."
    } else {
      message.textContent =
        "Une erreur est survenue lors du chargement de la météo."
    }

  }
}


