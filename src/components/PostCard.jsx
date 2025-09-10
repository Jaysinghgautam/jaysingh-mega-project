 import React from "react";
import appwriteService from "../appwrite/config";
import { Link } from "react-router-dom";

function PostCard({ $id, title, featuredImage }) {
  return (
    <Link to={`/post/${$id}`} className="block group">
      <div className="bg-white rounded-2xl shadow-md overflow-hidden transition-transform duration-300 hover:scale-[1.02] hover:shadow-xl">
        
        {/* Post Image */}
        <div className="relative h-52 w-full overflow-hidden">
          <img
            src={appwriteService.getFilePreview(featuredImage)}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Optional overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent"></div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h2 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300 line-clamp-2">
            {title}
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            ✍️ Click to read more
          </p>
        </div>
      </div>
    </Link>
  );
}

export default PostCard;
