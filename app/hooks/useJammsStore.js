import { useReducer, createContext, useContext } from 'react';

const JammsContext = createContext(null);

const initialState = {
    jamms: [],
};

const jammsReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_JAMM':
            return { ...state, jamms: [action.payload, ...state.jamms] };
        case 'RESET':
            return initialState;
        default:
            return state;
    }
};

export const JammsProvider = ({ children }) => {
    const [state, dispatch] = useReducer(jammsReducer, initialState);

    return (
        <JammsContext.Provider value={{ state, dispatch }}>
            {children}
        </JammsContext.Provider>
    );
};

export const useJammsStore = () => useContext(JammsContext);
