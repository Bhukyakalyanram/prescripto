import { createContext } from "react";


export const AppContext=createContext()

// context provider is used to share data between components without passing props down manually at every level
const AppContextProvider = (props) => {
    
    const currency='$'

    const calculateAge = (dob)=>{
        const today=new Date()
        const birtDate= new Date(dob)

        let age= today.getFullYear()-birtDate.getFullYear()
        return age;
    }

    const months = ["","Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

   // Function to format the date eg. ( 20_01_2000 => 20 Jan 2000 )
   const slotDateFormat=(slotDate)=>{
    const dateArray=slotDate.split('_')
    return dateArray[0]+" "+months[Number(dateArray[1])]+" "+dateArray[2]
   }

      
    const value={
      calculateAge,
      slotDateFormat,
      currency,
    }

    return(
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )

}

export default AppContextProvider

// AppContextProvider is used to wrap the entire application in order to provide the context to all components
// This allows components to access the context without having to pass props down manually at every level
// It is typically used in the main entry point of the application, such as index.js or App.js  