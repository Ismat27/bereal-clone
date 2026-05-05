import { supabase } from "@/lib/supabase/client";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

export interface User {
    id: string;
    name: string;
    email: string;
    username: string
    profileImage?: string;
    isOnboardingCompleted?: boolean,
}

interface AuthContextType {
    user: User | null;
    signUp: (email: string, password: string) => Promise<void>;
    updateUser: (userData: Partial<User>) => Promise<void>;
    signIn: (email: string, password: string) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {

    const [user, setUser] = useState<User | null>(null)

    const signIn = async (email: string, password: string) => {
        const { error, data } = await supabase.auth.signInWithPassword({
            email: email, password: password
        })
        if (error) throw error;
        if (data.user) {
            const user = await fetchUserProfile(data.user.id)
            setUser(user)
        }
    }

    const signUp = async (email: string, password: string) => {
        const { data, error } = await supabase.auth.signUp({ email: email, password: password })
        if (error) throw error;
        if (data.user) {
            const user = await fetchUserProfile(data.user.id)
            setUser(user)
        }
    }

    const updateUser = async (userData: Partial<User>) => {

        const updateData: any = {}
        if (userData.name !== undefined) updateData.name = userData.name
        if (userData.username !== undefined) updateData.username = userData.username
        if (userData.profileImage !== undefined) updateData.profile_image_url = userData.profileImage
        if (userData.isOnboardingCompleted !== undefined) updateData.onboarding_completed

        try {
            if (!user) throw new Error("Not authenticated")

            const { error } = await supabase.from("profile").update(updateData).eq("id", user.id)
            if (error) {
                throw (error)
            }
        } catch (error) {
            console.error("Error updating user", error)
            throw (error);
        }
    }

    const fetchUserProfile = async (userId: string): Promise<User | null> => {
        try {
            const { data, error } = await supabase.from("profile")
                .select("*")
                .eq("id", userId)
                .single()
            if (error) {
                console.error("Error fetching data", error)
                return null
            }
            if (!data) {
                console.error("No profile data")
                return null
            }

            const authUser = await supabase.auth.getUser()
            if (!authUser.data.user) {
                console.error("No auth user found")
                return null
            }

            const user: User = {
                id: data.id,
                name: data.name,
                email: authUser.data.user.email ?? "",
                username: data.username,
                profileImage: data.profile_image_url,
                isOnboardingCompleted: data.onboarding_completed
            }
            return user
        } catch (error) {
            console.error("An error occured")
            return null
        }
    }

    const checkSession = async () => {
        try {
            const { data: { session } } = await supabase.auth.getSession()
            if (session?.user) {
                const profile = await fetchUserProfile(session.user.id)
                setUser(profile)
            } else {
                setUser(null)
            }
        } catch (error) {
            console.error("Error checking session", error)
            setUser(null)
        }
    }

    useEffect(() => {
        checkSession()
    }, [])

    return (
        <AuthContext.Provider value={{ user: user, signUp: signUp, updateUser: updateUser, signIn: signIn }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (context == null) {
        throw ("Must be called inside auth provider cotext")
    }
    return context
}