
let apiKey='a679b89401ca89eb042fcbb775690f03'
let difKelvin=273.15
let url ='https://api.openweathermap.org/data/2.5/weather'


document.getElementById('botonBusqueda').addEventListener('click', ()=>{
    const ciudad=document.getElementById('ciudadEntrada').value

    if (ciudad){
        fetchDatosClima(ciudad)
    }

})

function fetchDatosClima(ciudad){

    fetch(`${url}?q=${ciudad}&appid=${apiKey}&lang=es`)

        .then(data => data.json())
        .then(data => mostrarDatosClima(data))

}

function mostrarDatosClima(data){
    console.log(data)

    const divDatosClima=document.getElementById('datosClima')
    divDatosClima.innerHTML=''

    const nombreCiudad=data.name
    const temperatura=data.main.temp
    const descripcion=data.weather[0].description
    const pais=data.sys.country
    const humedad=data.main.humidity
    const icono = data.weather[0].icon

    const ciudadTitulo=document.createElement('h2')
    ciudadTitulo.textContent=`${nombreCiudad}, ${pais}`
    const temperaturaInfo=document.createElement('p')
    temperaturaInfo.textContent=`La Temperatura es: ${Math.floor(temperatura-difKelvin)} ºC`
    const descripcionInfo=document.createElement('p')
    descripcionInfo.textContent=`La descripción meteorológica es: ${descripcion}`
    const inconInfo= document.createElement('img')
    inconInfo.src=`https://openweathermap.org/img/wn/${icono}@2x.png`
    const humedadInfo=document.createElement('p')
    humedadInfo.textContent=`La Humedad es de: ${humedad} %`

    divDatosClima.appendChild(ciudadTitulo)
    divDatosClima.appendChild(temperaturaInfo)
    divDatosClima.appendChild(humedadInfo)
    divDatosClima.appendChild(inconInfo)
    divDatosClima.appendChild(descripcionInfo)







}



