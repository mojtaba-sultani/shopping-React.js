import React, { useState } from 'react'
import ContactAndAbout from '../../Components/ContactAndAbout'
import BlogComponent from '../../Components/BlogComponents/BlogComponent'
import blogData from '../../Datas/BlogDatas'


export default function Blog() {
    const [BlogDatas] = useState(blogData);
    return (
        <>
            <ContactAndAbout title={"Blog Page"} />
            {BlogDatas.map(blog => ( 
            <BlogComponent id={blog.id} month={blog.time.month}year={blog.time.year}image={blog.image}title={blog.title}detalis={blog.detalis}admin={blog.admin}category={blog.category}comments={blog.comments} day={blog.time.day} />
            ))}
        </>
    )
}
