import { useContext } from "react"
import { UserContext } from "../../context/userDataContext"
import { getUserPosts } from "../../services/userPosts.services";
import { authContext } from "../../context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import Loading from "../../component/sharedComponent/Loading/Loading";
import PostCard from "../../component/sharedComponent/PostCard/PostCard";
import type { PostItem } from "../../types/post.type";
import CreatePost from "../../component/sharedComponent/CreatePost/CreatePost";
import { Helmet } from "react-helmet";

export default function Profile() {

  const { userData } = useContext(UserContext);
  const { userToken } = useContext(authContext);

  async  function getPosts(){
    if(userToken){
      const response = await getUserPosts(userToken, userData?.id !);
      return response.data.posts;
    }
  }


  const { data,isError, isLoading,error  } = useQuery({
    queryFn: getPosts,
    queryKey: ['profilePosts', userData?.id],
    enabled: !!userToken && !!userData?.id,
  });

  if (isLoading) {
    return <Loading />;
  }

  if (isError) {
    return <p>{error?.message || "Error loading posts"}</p>
  }

  return (
    <>
    <Helmet>
        <title>Profile</title>
      </Helmet>
    
<div className="h-full bg-gray-200 p-8">
  <div className="bg-white rounded-lg shadow-xl pb-8">

    <div className="w-full h-62.5">
      <img src={userData?.cover ? userData.cover : "/imageCover.jfif"} className="w-full h-full object-cover rounded-tl-lg rounded-tr-lg" />
    </div>
    <div className="flex flex-col items-center -mt-20">
      <img src={userData?.photo} className="w-40 border-4 border-slate-200 rounded-full" />
      <div className="flex items-center space-x-2 mt-2">
        <p className="text-2xl">{userData?.name}</p>
        <span className="bg-blue-500 rounded-full p-1" title="Verified">
          <svg xmlns="http://www.w3.org/2000/svg" className="text-gray-100 h-2.5 w-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
          </svg>
        </span>
      </div>
      <p className="text-gray-700">{userData?.username}</p>
      <p className="text-sm text-gray-500">{userData?.email}</p>
    </div>
    </div>

    <div className="flex flex-col items-center mt-6">
    <CreatePost />

    {data?.map((post: PostItem) => (
      <PostCard key={post._id} post={post} showDetails={true} />
    ))}
  </div>

    </div>




    </>
  )
}
