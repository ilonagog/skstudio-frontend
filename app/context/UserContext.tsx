"use client";

import {createContext, useState, useEffect, useCallback, useContext, type ReactNode} from "react";

export type User = {
    id: number;
    email: string;
    first_name: string;
    last_name: string;
    admin: boolean;
    
};
export type Review ={
    id: number;
    comment: string;
    rating: number;
    product_id: number;
    user_id: number;
    user: {
        id: number;
        first_name: string;
        last_name:string;
        email:string;
    };
};

type UserContextType = {
    user: User | null;
    loggedIn: boolean;
    loading: boolean;
    reviews: Review[];
    login: (user: User) => void;
    logout: () => void;
    updateUser: (user: User) => void;
    fetchReviews: ()=> Promise<void>;
}


const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser =() =>{
    const context = useContext(UserContext);

    if(!context) {
        throw new Error("useUser must be used within a ")
    }
    return context;
};

const UserProvider = ({children}: { children: ReactNode}) => {
    const [user, setUser]= useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const loggedIn =user !== null;
    const [reviews, setReviews]= useState<Review[]>([]);

    const fetchReviews = useCallback (async()=>{
        try{
            const response = await fetch("/api/reviews", {
                credentials: "include",
            });
            if(!response.ok){
                throw new Error("Cound not fetch reviews");
            }
            const data = await response.json();
            console.log(data);
            setReviews(data);
        }catch(error) {
            console.error(error);
        }

    }, []);
    useEffect(()=>{
        let cancelled = false;
        async function loadUser() {
            try {
                const response = await fetch("/api/me",{credentials: "include"});
                const data = response.ok ?  await response.json() : null;
                if(cancelled) return;
                setUser(data);
                if(data) await fetchReviews();
            }   catch(error) {
                if(!cancelled) setUser(null);
            }   finally{
                if(!cancelled) setLoading(false)
            }
        }
        loadUser();
        return ()=> {
            cancelled = true;
        }
        },[fetchReviews]);



    const login = (user: User) =>{
        setUser(user);
        fetchReviews()
    }
    const logout=()=>{
        setUser(null)
        setReviews([]);
    };

    const updateUser = (updatedUser: User) => {
        setUser(updatedUser);
    };
    return (
        <UserContext.Provider value={{user, loggedIn, loading, login, logout, reviews, updateUser, fetchReviews}}>
            {children}
        </UserContext.Provider>
    );
};
export {UserProvider, UserContext};
 