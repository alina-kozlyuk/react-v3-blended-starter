import axios from "axios";
import { Post } from "../types/post";

axios.defaults.baseURL = "https://jsonplaceholder.typicode.com";

type FetchPostsResponse = Post[];


export const fetchPosts = async (searchText: string, page: number): Promise<{posts: Post[], totalCount: number}> => {
    const params = {
        _page: page,
        _limit: 8,
        ...(searchText !== '' && {q: searchText})
    };

    const response = await axios.get<FetchPostsResponse>('/posts', { params });

    const totalCount = Number(response.headers['x-total-count']);

    return {
        posts: response.data,
        totalCount
    };
};

export const createPost = async (newPost) => {};

export const editPost = async (newDataPost) => {};

export const deletePost = async (postId: number) => {
    const {data} = await axios.delete(`/posts/${postId}`);
    
    return data;    
};
