import Post from "../../component/Post/Post";
import CreatePost from "../../component/sharedComponent/CreatePost/CreatePost";
import {Helmet} from "react-helmet";

export default function NewsFeed() {


  return (
    <main >

      <Helmet>
        <title>News Feed</title>
      </Helmet>
      <div className="container md:w-[80%] mx-auto my-10">
        <div className="grid gap-x-5 md:grid-cols-12">
          <div className="left-sidebare  col-span-3">
            <p>sidebare</p>
          </div>
          <div className="post-list  col-span-6">
            <CreatePost />
            <Post />
          </div>
          <div className="right-sidebare  col-span-3">
            <p>sidebare</p>
          </div>
        </div>
      </div>

    </main>
  )
}
