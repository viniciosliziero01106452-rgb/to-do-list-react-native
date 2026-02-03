import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import 'reset-native-reanimated';

export default function RootLayout(){
    const {loaded} = useFonts({
        Spacemono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    });

    if(!loaded){
        return null;
    }

    return(
        // tods as rotas precisam estar aqui
        <Stack>
            <Stack.Screen name="index" option={{ headerShown: false}}/>
            <Stack.Screen name="add" option={{ headerShown: false}}/>
            <Stack.Screen name="edit" option={{ headerShown: false}}/>
            <Stack.Screen name="pomodoro" option={{ headerShown: false}}/>
            <Stack.Screen name="+not-found" option={{ headerShown: false}}/>
        </Stack>
    )
}