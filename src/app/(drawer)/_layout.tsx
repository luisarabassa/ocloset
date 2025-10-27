import { DrawerContent } from "@/src/components/drawer-content"
import { Drawer } from "expo-router/drawer"

export default function DrawerLayout() {
    return (
        <Drawer
            defaultStatus="open"
            drawerContent={(props) => < DrawerContent {...props} />}
            screenOptions={{
                headerShown: false,
                drawerStyle: {
                    width: "75%",
                },
                drawerType: "front",
            }}
        >
        </Drawer >
    )
}