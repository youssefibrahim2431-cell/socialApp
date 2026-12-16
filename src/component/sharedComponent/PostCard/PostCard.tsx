import type { PostItem } from "../../../types/post.type";
import { FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
import PostComment from "../postComment/PostComment";
import AllComments from "../allComments/AllComments";
import CreateComment from "../createComment/CreateComment";
import DropDownList from "../dropDownList/DropDownList";
import { UserContext } from "../../../context/userDataContext";
import { useContext } from "react";

export default function PostCard({ post, showDetails }: { post: PostItem; showDetails: boolean }) {

    const { userData } = useContext(UserContext);
    return (
        <>
            <div className="bg-white my-4 dark:bg-gray-800 border linkedin-border rounded-lg shadow-sm max-w-xl w-full overflow-hidden">
                <div className="p-4">
                    {/* Post Header */}
                    <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center space-x-3">
                            <img className="w-12 h-12 rounded-full object-cover shrink-0" src={post?.user?.photo} alt="User Avatar" />
                            <div className="text-sm min-w-0">
                                <a href="#" className="font-semibold text-primary hover:underline hover:text-blue-700 dark:hover:text-blue-400">
                                    {post?.user?.name}
                                </a>
                                <p className="text-xs text-secondary flex items-center">
                                    1d • Edited •
                                    <svg className="w-3 h-3 text-secondary" fill="currentColor" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path d="M0 8a8 8 0 1 0 16 0A8 8 0 0 0 0 8zm8-6.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM6 8a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1V8zm5.472.088a1.144 1.144 0 0 0-1.944-.972 1.144 1.144 0 1 0 1.944.972zM4.5 7a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" /></svg>
                                </p>
                            </div>
                        </div>
                        {userData?.id === post?.user?._id && (
                            <button aria-label="More options" className="text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full p-1.5 -mt-1 -mr-1.5">
                                <DropDownList postId={post._id} />
                                {/* <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" /></svg> */}
                            </button>
                        )}
                    </div>
                    {/* Post Content */}
                    <div className="text-sm text-primary mb-3 wrap-break-word">
                        {post?.body}
                    </div>
                    {/* Media (Optional - Example Image) */}
                    {post.image && (
                        <div className="mb-3 -mx-4 sm:mx-0 sm:rounded-lg overflow-hidden">
                            <img src={post?.image} alt="Post media content" className="w-full object-cover" />
                        </div>
                    )}
                    {/* Engagement Stats */}
                    <div className="flex items-center justify-between text-xs text-secondary mb-2">
                        <div className="flex items-center space-x-1">
                            <FaHeart />
                            <span className="hover:text-blue-600 hover:underline cursor-pointer">{post?.likesCount}</span>
                        </div>
                        <div className="space-x-2">
                            <span className="hover:text-blue-600 hover:underline cursor-pointer">{post?.commentsCount} comments</span>
                            <span>•</span>
                            <span className="hover:text-blue-600 hover:underline cursor-pointer">{post?.sharesCount} shares</span>
                        </div>
                    </div>
                    {showDetails && (
                        <Link className="text-sky-600" to={`/PostDetails/${post?._id}`}>show more details</Link>
                    )}
                    {/* Action Bar */}
                    <div className="border-t linkedin-border pt-2 flex justify-around text-sm font-medium text-gray-600 dark:text-gray-300">
                        {/* <button aria-label="Comment" className="flex items-center space-x-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded w-full justify-center transition-colors duration-150">
                            <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.282 48.282 0 005.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" /></svg>
                            <span>Comment</span>
                        </button>
                        <button aria-label="Send" className="flex items-center space-x-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded w-full justify-center transition-colors duration-150">
                            <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" /></svg>
                            <span>Send</span>
                        </button> */}

                            <CreateComment postId={post?._id}/>


                    </div>

                    {post.topComment && showDetails && (
                        <PostComment comment={post?.topComment} />
                    )}

                    {!showDetails && (
                        <AllComments postId={post?._id} />
                    )}

                </div>
            </div>

        </>
    )
}
