export async function GitDataPlants(){
    const reponse= await fetch("plantes.json")
    const data=await reponse.json()
    console.log(data)
    return data
}

