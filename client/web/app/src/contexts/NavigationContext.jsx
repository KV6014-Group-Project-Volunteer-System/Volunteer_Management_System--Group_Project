/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react';

const NavigationContext = createContext();

export function NavigationProvider({ children }) {
    const [nav, setNav] = useState({
        showTop: true,
        showBottom: true,
        title: "App Name",
        leftButton: "back",
        rightButton: null,
    });

    return (
        <NavigationContext.Provider value={{ nav, setNav }}>
            {children}
        </NavigationContext.Provider>
    );
}

export function useNavigation() {
    const context = useContext(NavigationContext);
    if (!context) {
        throw new Error('useNavigation must be used within NavigationProvider');
    }
    return context;
}