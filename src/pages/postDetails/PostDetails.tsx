import { useParams } from "react-router-dom"
import { getSinglePost } from "../../services/singlePost.services";
import { useContext } from "react";
import { authContext } from "../../context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import Loading from "../../component/sharedComponent/Loading/Loading";
import PostCard from "../../component/sharedComponent/PostCard/PostCard";

export default function PostDetails() {

    let { postId } = useParams<{ postId: string | undefined }>();
    const { userToken } = useContext(authContext);

    async function getDetails() {
        try {
            if (userToken && postId) {
                const { data } = await getSinglePost(userToken, postId)
                return data.post
            }
        } catch (err) {
            
        }
    }   

    const { data, isLoading, isError ,error} = useQuery({
        queryFn: getDetails,
        queryKey: ['postDetails',postId],
    })

      if(isLoading){
        return <Loading/>
      }
    
    
      if(isError){
        return <p className="text-red-700">{error?.message || "there is an error could not fetch posts..."}</p>
      }

    return (
        <div className="  flex justify-center">
          <PostCard post={data} showDetails={false}/>
        </div>
    )
}  