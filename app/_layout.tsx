import { Stack } from "expo-router";

export default function Layout(){
    return(
        <Stack>
            <Stack.Screen
             name="index" 
             options={{title:"login"}}
             />
        
        <Stack.Screen
             name="cadastro" 
             options={{title:"cadastro"}}
             />
        
        <Stack.Screen
             name="logado" 
             options={{title:"Area logada",
              headerBackVisible:false
             }}
             /> 
        </Stack>
    )
}
