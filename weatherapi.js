document.addEventListener('DOMContentLoaded' , ()=>{
    let inputbox = document.getElementById("cityinput") ; // input 
    let btn = document.getElementById("getweatherbtn") ;  // button

    const weatherinfo = document.getElementById("weather-info") ;  // information div container
    const cityname = document.getElementById("cityname") ;   // city name h1 
    const temp = document.getElementById("temperature") ;   // temperature p 
    const description = document.getElementById("description") ;  /// description p 

    const errormessage = document.getElementById("error-message") ; 

    const apikey = "bec5880fbb996618ece22070c8fcc9f1" ; // like a strong password 

     btn.addEventListener('click' , async ()=>{
         const city = inputbox.value.trim() ;
         if( !city ) return ; 
         
         // whenever making a call to somebody's else's server
         // 1.) may throw some error      2.) server database -- always in another continent 
         try{
            const weatherdata = await fetchweatherdata( city ) ; // kyunki data aane m time lgta h humein wait krni pad skti -- await
            displayweatherdata( weatherdata ) ; 
         }catch( error ){
            showerror() ; 
         }

     })

// functtions only need to do one job at a time and this do fetching display function ko call ni krregaa ye 
     async function fetchweatherdata( city ){
          // gets the data from website 
          // fetch request -- js alone cant make this request -- node or browser enviornment needed to make fetch request
          // now we use fetchAPI
          const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`; 
          const response = await fetch(url); 
          console.log( typeof response ) ; 
          console.log( "Response" , response ) ;  // is a promise 
          
          if( !response.ok ){
            throw new Error("city not found!!!") ; 
          }
          const data = await response.json() ; 
          return data ;
     }

 function displayweatherdata( data ){
      console.log( data ) ; 
        // display the weather data 
        // name is the string ,, main is the complex object ,, weather is the arrray 
        const {name , main , weather } = data ; 
        cityname.innerHTML = name ; // ye toh basic string thiiii 
        temp.innerHTML = `Temperature : ${main.temp}` ; // ek object thaaa
        description.innerHTML = `weather : ${weather[0].description}` ; // ek array thaa

        // remeber humne iske container ko hidden class di thi 
        weatherinfo.classList.remove("hidden") ; 
        errormessage.classList.add("hidden") ;
     }

     function showerror(){
        // div--weather info {cityname , temp , data } --> hidden   &&& errmessage -- remove hidden 
        weatherinfo.classList.add("hidden") ; 
        errormessage.classList.remove("hidden") ; 
     }

});
