import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabase/client";
import { uploadPostImage } from "@/lib/supabase/storage";
import { useEffect, useState } from "react";

export interface PostUser {
    id: string;
    name: string;
    username: string;
    profile_image_url?: string;
}

export interface Post {
    id: string,
    user_id: string,
    created_at: string,
    expires_at: string,
    description?: string,
    image_url: string,
    is_active: boolean,
    profile?: PostUser
}

export const usePost = () => {
    const [posts, setPosts] = useState<Post[]>([])
    const { user } = useAuth()
    const [isLoadingPosts, setIsLoadingPosts] = useState(false)

    useEffect(() => {
        loadPosts()
    }, [])

    const createPost = async (imageUri: string, descripton?: string) => {
        if (!user) {
            throw new Error("User not authenticated")
        }
        try {
            const imageUrl = await uploadPostImage(user.id, imageUri)

            const now = new Date();
            const expiresAt = new Date(now.getTime() + 24 * 60 * 60 * 1000)

            const { error, data } = await supabase.
                from("posts")
                .insert({
                    user_id: user.id,
                    expires_at: expiresAt.toISOString(),
                    is_active: true,
                    description: descripton || null,
                    image_url: imageUrl
                })
                .select()
                .single()

            if (error) {
                console.error("Error creating post", error)
                throw error
            }

        } catch (error) {
            console.error("Error creating post", error)
            throw error
        }
    }

    const loadPosts = async () => {
        if (!user) return;
        try {
            setIsLoadingPosts(true)
            const { data: postsData, error: postsError } = await supabase
                .from("posts")
                .select(`*, profile(id, name, username, profile_image_url)`)
                .eq("is_active", true)
                .gt("expires_at", new Date().toISOString())
                .order("created_at", { ascending: false })

            if (postsError) {
                console.error("Error loading posts: ", postsError)
                throw (postsError)
            }

            if (!postsData || postsData.length == 0) {
                setPosts([])
                return
            }

            const postWithProfile = postsData.map((post) => ({
                ...post,
                profile: post.profile || null
            }))

            setPosts(postWithProfile)

        } catch (error) {
            console.error("Error loading posts", error)
        } {
            setIsLoadingPosts(false)
        }
    }

    const refreshPosts = () => {
        loadPosts()
    }

    return { createPost, posts, refreshPosts };

}