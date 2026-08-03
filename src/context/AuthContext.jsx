    import {
    createContext,
    useContext,
    useState
} from "react";

import {
    getCurrentUser,
    login,
    logout
} from "../utils/auth";

const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [user, setUser] = useState(
        getCurrentUser()
    );

    const handleLogin = (email, password) => {

        const u = login(email, password);

        if (u) {

            setUser(u);

            return true;
        }

        return false;
    };

    const handleLogout = () => {

        logout();

        setUser(null);
    };

    return (

        <AuthContext.Provider

            value={{
                user,
                login: handleLogin,
                logout: handleLogout
            }}

        >

            {children}

        </AuthContext.Provider>

    );

}

export const useAuth = () => useContext(AuthContext);