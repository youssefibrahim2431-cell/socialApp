import { useContext } from "react";
import { getAllComments } from "../../../services/allComments.services";
import PostComment from "../postComment/PostComment";
import { authContext } from "../../../context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import type { Comment } from "../../../types/comment.type";

export default function AllComments({postId}:{postId:string}) {

    const { userToken } = useContext(authContext);

    async function getComments(){
        if(userToken) {

           const response =await getAllComments(userToken,postId)
           return response
        }
    }


    const { data,isError } = useQuery({
        queryFn:getComments,
        queryKey:['allComments'],
    })
    console.log(data)
    console.log(isError)


  return (
    <>
    {data?.data.comments.map((comment:Comment)=>{
        return <PostComment comment={comment} />
    })}
    </>
  )
}
