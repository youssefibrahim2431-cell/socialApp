import { useContext } from "react";
import { getAllPosts } from "../../services/allPosts.services";
import PostCard from "../sharedComponent/PostCard/PostCard";
import { authContext } from "../../context/AuthContext";
import type { PostItem } from "../../types/post.type";
import Loading from "../sharedComponent/Loading/Loading";
import axios from "axios";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";

export default function Post() {

  const { userToken } = useContext(authContext);




  async function AllPosts() {
    try {

      if (userToken) {

        const { data } = await getAllPosts(userToken);
        return data
      }
    } catch (err) {
      if(axios.isAxiosError(err)){
        toast.error(err.response?.data.message || "there is an error could not fetch posts..."); 
      }

      throw err;
    }
  }

  let {data , isLoading,isError,error} = useQuery({
    queryFn: AllPosts,
    queryKey: ['posts'],
    select: (data) => data?.posts,
  })
  

  if(isLoading){
    return <Loading/>
  }


  if(isError){
    return <p className="text-red-700">{error?.message || "there is an error could not fetch posts..."}</p>
  }

  return (
    <div>

      {data && data.map((post: PostItem) => <PostCard key={post._id} post={post} showDetails={true} />)}
    </div>
  )
}
