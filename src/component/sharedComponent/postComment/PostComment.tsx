import type { Comment } from "../../../types/comment.type";

export default function PostComment({ comment}: {comment: Comment}) {
    return (
        <div className="py-2 border border-slate-300 rounded-md my-3 bg-slate-200">
            <div>
                <div className="flex items-center space-x-2">
                    <img src={comment?.commentCreator?.photo} alt="User Avatar" className="w-6 h-6 rounded-full" />
                    <div>
                        <p className="text-gray-800 font-semibold">{comment?.commentCreator?.name}</p>
                        <p className="text-gray-500 text-sm">{comment?.content}</p>
                    </div>
                </div>
            </div>

        </div>
    )
}
